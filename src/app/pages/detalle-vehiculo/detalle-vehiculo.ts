import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo';
import { Animaciones } from '../../services/animaciones';
import { Vehiculos } from '../../services/vehiculos';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-vehiculo',
  styleUrl: './detalle-vehiculo.scss',
  templateUrl: './detalle-vehiculo.html',
})
export class DetalleVehiculo {
  private readonly vehiculosService = inject(Vehiculos);
  private readonly animaciones = inject(Animaciones);
  private readonly router = inject(Router);

  // Vehículo resuelto por vehiculoResolver e inyectado gracias a withComponentInputBinding()
  readonly vehiculo = input.required<Vehiculo>();

  protected readonly duracionPasoMs = this.animaciones.cuadernoPasoMs;

  protected readonly anillas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  protected readonly direccionPaso = signal<'siguiente' | 'anterior' | null>(null);

  protected readonly idAnterior = computed(() =>
    this.vehiculosService.obtenerIdAnterior(this.vehiculo().id),
  );

  protected readonly idSiguiente = computed(() =>
    this.vehiculosService.obtenerIdSiguiente(this.vehiculo().id),
  );

  protected readonly posicion = computed(() =>
    this.vehiculosService.obtenerPosicion(this.vehiculo().id),
  );

  protected pasarPagina(direccion: 'siguiente' | 'anterior', idDestino: number): void {
    if (this.direccionPaso() !== null) {
      return;
    }

    this.direccionPaso.set(direccion);

    setTimeout(() => {
      this.router.navigate(['/catalogo', idDestino]);
      setTimeout(() => {
        this.direccionPaso.set(null);
      }, this.animaciones.cuadernoReboteMs);
    }, this.animaciones.cuadernoPasoMs);
  }
}
