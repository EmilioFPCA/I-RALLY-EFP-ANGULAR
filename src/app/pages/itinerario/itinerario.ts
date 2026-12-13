import { HttpClient } from '@angular/common/http';
import {
  Component,
  ElementRef,
  OnDestroy,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Etapa } from '../../models/etapa';

@Component({
  imports: [CabeceraPagina],
  selector: 'app-itinerario',
  styleUrl: './itinerario.scss',
  templateUrl: './itinerario.html',
})
export class Itinerario implements OnDestroy {
  private readonly http = inject(HttpClient);
  private readonly mapaRef = viewChild<ElementRef<HTMLDivElement>>('mapaRef');

  private mapa: L.Map | null = null;
  private rutaCompletaLayer: L.Polyline | null = null;
  private rutaActivaLayer: L.Polyline | null = null;
  private marcadores = new Map<number, L.Marker>();

  protected readonly etapas = signal<Etapa[]>([]);
  protected readonly cargando = signal<boolean>(true);
  protected readonly error = signal<string | null>(null);
  protected readonly etapaActivaId = signal<number>(1);

  protected readonly etapaActiva = computed(
    () => this.etapas().find((etapa) => etapa.id === this.etapaActivaId()) ?? this.etapas()[0],
  );

  protected readonly distanciaTotal = computed(() =>
    this.etapas().reduce((acumulado, etapa) => acumulado + etapa.distanciaKm, 0),
  );

  protected readonly distanciaAcumulada = computed(() => {
    const idActivo = this.etapaActivaId();
    return this.etapas()
      .filter((etapa) => etapa.id <= idActivo)
      .reduce((acumulado, etapa) => acumulado + etapa.distanciaKm, 0);
  });

  constructor() {
    this.http.get<Etapa[]>('data/itinerario.json').subscribe({
      next: (datos) => {
        this.etapas.set(datos);
        if (datos.length > 0) {
          this.etapaActivaId.set(datos[0].id);
        }
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el itinerario oficial de la jornada.');
        this.cargando.set(false);
      },
    });

    // Inicializa el mapa Leaflet en cuanto el contenedor y las etapas estén listos
    effect(() => {
      const contenedor = this.mapaRef()?.nativeElement;
      const lista = this.etapas();

      if (contenedor && lista.length > 0 && !this.mapa) {
        this.inicializarMapa(contenedor, lista);
      }
    });

    // Actualiza marcadores y tramo activo al cambiar la etapa seleccionada
    effect(() => {
      const idActivo = this.etapaActivaId();
      const lista = this.etapas();

      if (this.mapa && lista.length > 0) {
        this.actualizarEstadoMapa(lista, idActivo);
      }
    });
  }

  ngOnDestroy(): void {
    this.mapa?.remove();
    this.mapa = null;
  }

  protected seleccionarEtapa(id: number): void {
    this.etapaActivaId.set(id);
    const etapa = this.etapas().find((e) => e.id === id);
    if (etapa && this.mapa) {
      this.mapa.flyTo([etapa.lat, etapa.lng], 12, { duration: 0.7 });
      this.marcadores.get(id)?.openPopup();
    }
  }

  protected verRutaCompleta(): void {
    if (this.mapa && this.rutaCompletaLayer) {
      this.mapa.fitBounds(this.rutaCompletaLayer.getBounds(), { padding: [36, 36] });
    }
  }

  protected etapaAnterior(): void {
    const lista = this.etapas();
    const indice = lista.findIndex((e) => e.id === this.etapaActivaId());
    if (indice > 0) {
      this.seleccionarEtapa(lista[indice - 1].id);
    }
  }

  protected etapaSiguiente(): void {
    const lista = this.etapas();
    const indice = lista.findIndex((e) => e.id === this.etapaActivaId());
    if (indice >= 0 && indice < lista.length - 1) {
      this.seleccionarEtapa(lista[indice + 1].id);
    }
  }

  private inicializarMapa(contenedor: HTMLDivElement, lista: Etapa[]): void {
    this.mapa = L.map(contenedor, {
      center: [40.72, -3.53],
      zoom: 11,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.mapa);

    const coords: L.LatLngExpression[] = lista.map((etapa) => [etapa.lat, etapa.lng]);

    this.rutaCompletaLayer = L.polyline(coords, {
      color: '#141213',
      weight: 4,
      opacity: 0.45,
      dashArray: '8 8',
    }).addTo(this.mapa);

    this.rutaActivaLayer = L.polyline([coords[0]], {
      color: '#7d1928',
      weight: 5,
      opacity: 0.95,
    }).addTo(this.mapa);

    for (const etapa of lista) {
      const marcador = L.marker([etapa.lat, etapa.lng], {
        icon: this.crearIcono(etapa, etapa.id === this.etapaActivaId()),
      })
        .addTo(this.mapa)
        .bindPopup(
          `<strong>${etapa.hora} h · ${etapa.titulo}</strong><br>${etapa.ubicacion}`,
        );

      marcador.on('click', () => {
        this.etapaActivaId.set(etapa.id);
      });

      this.marcadores.set(etapa.id, marcador);
    }

    this.mapa.fitBounds(this.rutaCompletaLayer.getBounds(), { padding: [36, 36] });

    // Recalcula el tamaño tras el primer pintado para cargar todas las teselas
    setTimeout(() => {
      if (this.mapa && this.rutaCompletaLayer) {
        this.mapa.invalidateSize();
        this.mapa.fitBounds(this.rutaCompletaLayer.getBounds(), { padding: [36, 36] });
      }
    }, 120);
  }

  private actualizarEstadoMapa(lista: Etapa[], idActivo: number): void {
    const coordsActivas: L.LatLngExpression[] = lista
      .filter((etapa) => etapa.id <= idActivo)
      .map((etapa) => [etapa.lat, etapa.lng]);

    this.rutaActivaLayer?.setLatLngs(coordsActivas);

    for (const etapa of lista) {
      const marcador = this.marcadores.get(etapa.id);
      if (marcador) {
        marcador.setIcon(this.crearIcono(etapa, etapa.id === idActivo));
      }
    }
  }

  private crearIcono(etapa: Etapa, esActivo: boolean): L.DivIcon {
    const esRecorrido = etapa.id < this.etapaActivaId();
    const esMeta = etapa.tipo === 'Meta';
    const clases = [
      'rally-pin',
      esActivo ? 'rally-pin--activo' : '',
      esRecorrido ? 'rally-pin--recorrido' : '',
      esMeta ? 'rally-pin--meta' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const etiqueta = esMeta ? '⚑' : String(etapa.id);

    return L.divIcon({
      className: 'rally-pin-wrapper',
      html: `<span class="${clases}">${etiqueta}</span>`,
      iconSize: esMeta ? [36, 36] : [32, 32],
      iconAnchor: esMeta ? [18, 18] : [16, 16],
      popupAnchor: [0, -18],
    });
  }
}
