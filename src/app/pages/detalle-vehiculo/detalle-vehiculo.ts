import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo';
import { Vehiculos } from '../../services/vehiculos';

@Component({
  imports: [RouterLink],
  selector: 'app-detalle-vehiculo',
  styleUrl: './detalle-vehiculo.scss',
  templateUrl: './detalle-vehiculo.html',
})
export class DetalleVehiculo {
  private readonly vehiculosService = inject(Vehiculos);

  // Vehículo resuelto por vehiculoResolver e inyectado gracias a withComponentInputBinding()
  readonly vehiculo = input.required<Vehiculo>();

  protected readonly idSiguiente = computed(() =>
    this.vehiculosService.obtenerIdSiguiente(this.vehiculo().id),
  );
}
