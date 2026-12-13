import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';
import { CategoriaVehiculo } from '../../models/vehiculo';
import { Vehiculos } from '../../services/vehiculos';

@Component({
  imports: [CabeceraPagina, TarjetaVehiculo],
  selector: 'app-catalogo',
  styleUrl: './catalogo.scss',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  private readonly vehiculosService = inject(Vehiculos);
  private readonly router = inject(Router);

  // Query param ?categoria=... inyectado con withComponentInputBinding()
  readonly categoria = input<string>();

  protected readonly cargando = this.vehiculosService.cargando;
  protected readonly error = this.vehiculosService.error;
  protected readonly totalVehiculos = computed(() => this.vehiculosService.vehiculos().length);

  protected readonly categorias: CategoriaVehiculo[] = [
    'Deportivo Clásico',
    'Rally Histórico',
    'Gran Turismo',
    'Clásico Popular',
  ];

  protected readonly decadas: string[] = ['1950s', '1960s', '1970s', '1980s'];

  // Estado reactivo de filtros mediante Angular Signals
  protected readonly busqueda = signal<string>('');
  protected readonly categoriaSeleccionada = signal<string>('todas');
  protected readonly decadaSeleccionada = signal<string>('todas');

  constructor() {
    effect(() => {
      const catQuery = this.categoria();
      if (catQuery && this.categorias.includes(catQuery as CategoriaVehiculo)) {
        this.categoriaSeleccionada.set(catQuery);
      }
    });
  }

  protected readonly hayFiltrosActivos = computed(
    () =>
      this.busqueda().trim().length > 0 ||
      this.categoriaSeleccionada() !== 'todas' ||
      this.decadaSeleccionada() !== 'todas',
  );

  // Listado filtrado en tiempo real con computed()
  protected readonly vehiculosFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoriaSeleccionada();
    const decada = this.decadaSeleccionada();

    return this.vehiculosService.vehiculos().filter((vehiculo) => {
      const coincideTexto =
        texto.length === 0 ||
        `${vehiculo.marca} ${vehiculo.modelo}`.toLowerCase().includes(texto) ||
        vehiculo.dorsal.toLowerCase().includes(texto);

      const coincideCategoria = categoria === 'todas' || vehiculo.categoria === categoria;
      const coincideDecada = decada === 'todas' || vehiculo.decada === decada;

      return coincideTexto && coincideCategoria && coincideDecada;
    });
  });

  protected actualizarBusqueda(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  protected seleccionarCategoria(evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    this.categoriaSeleccionada.set(select.value);
  }

  protected seleccionarDecada(evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    this.decadaSeleccionada.set(select.value);
  }

  protected limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoriaSeleccionada.set('todas');
    this.decadaSeleccionada.set('todas');
    this.router.navigate(['/catalogo'], { replaceUrl: true });
  }
}
