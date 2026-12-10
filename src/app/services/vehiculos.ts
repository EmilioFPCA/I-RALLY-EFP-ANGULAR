import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import { Vehiculo } from '../models/vehiculo';

@Service()
export class Vehiculos {
  private readonly http = inject(HttpClient);

  // Signal privada y modificable: solo este servicio la actualiza
  private readonly _vehiculos = signal<Vehiculo[]>([]);
  private readonly _cargando = signal<boolean>(true);
  private readonly _error = signal<string | null>(null);

  // Señales de solo lectura para los componentes
  readonly vehiculos = this._vehiculos.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly error = this._error.asReadonly();

  // Un vehículo destacado por cada categoría para la página de Inicio
  readonly destacados = computed(() => {
    const categoriasOrden = [
      'Deportivo Clásico',
      'Rally Histórico',
      'Gran Turismo',
      'Clásico Popular',
    ] as const;

    const lista = this._vehiculos();
    return categoriasOrden
      .map(
        (cat) =>
          lista.find((v) => v.categoria === cat && v.destacado) ??
          lista.find((v) => v.categoria === cat),
      )
      .filter((v): v is Vehiculo => v !== undefined);
  });

  constructor() {
    this.asegurarCarga().subscribe();
  }

  asegurarCarga(): Observable<Vehiculo[]> {
    if (this._vehiculos().length > 0) {
      return of(this._vehiculos());
    }

    return this.http.get<Vehiculo[]>('data/vehiculos.json').pipe(
      tap((datos) => {
        this._vehiculos.set(datos);
        this._cargando.set(false);
        this._error.set(null);
      }),
      catchError(() => {
        this._error.set('No se pudieron cargar los vehículos del catálogo.');
        this._cargando.set(false);
        return of([]);
      }),
    );
  }

  obtenerPorId(id: number): Vehiculo | undefined {
    return this._vehiculos().find((vehiculo) => vehiculo.id === id);
  }

  obtenerIdSiguiente(idActual: number): number | undefined {
    const lista = this._vehiculos();
    if (lista.length === 0) {
      return undefined;
    }
    const indice = lista.findIndex((vehiculo) => vehiculo.id === idActual);
    if (indice === -1) {
      return lista[0].id;
    }
    return lista[(indice + 1) % lista.length].id;
  }

  obtenerIdAnterior(idActual: number): number | undefined {
    const lista = this._vehiculos();
    if (lista.length === 0) {
      return undefined;
    }
    const indice = lista.findIndex((vehiculo) => vehiculo.id === idActual);
    if (indice === -1) {
      return lista[0].id;
    }
    return lista[(indice - 1 + lista.length) % lista.length].id;
  }

  obtenerPosicion(idActual: number): { actual: number; total: number } {
    const lista = this._vehiculos();
    const indice = lista.findIndex((vehiculo) => vehiculo.id === idActual);
    return {
      actual: indice === -1 ? 1 : indice + 1,
      total: lista.length || 1,
    };
  }

  // Añade un vehículo inscrito de forma inmutable y devuelve el registro creado con su dorsal
  registrarVehiculo(datos: Omit<Vehiculo, 'id' | 'dorsal' | 'decada' | 'destacado'>): Vehiculo {
    const lista = this._vehiculos();
    const nuevoId = lista.reduce((max, v) => Math.max(max, v.id), 0) + 1;
    const numeroDorsal = String(40 + nuevoId).padStart(2, '0');
    const decada = `${Math.floor(datos.anio / 10) * 10}s`;

    const nuevoVehiculo: Vehiculo = {
      ...datos,
      id: nuevoId,
      dorsal: numeroDorsal,
      decada,
      destacado: false,
    };

    this._vehiculos.update((actual) => [nuevoVehiculo, ...actual]);
    return nuevoVehiculo;
  }
}
