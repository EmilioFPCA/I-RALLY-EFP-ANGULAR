import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo';

@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta-vehiculo',
  styleUrl: './tarjeta-vehiculo.scss',
  templateUrl: './tarjeta-vehiculo.html',
})
export class TarjetaVehiculo {
  readonly vehiculo = input.required<Vehiculo>();
  readonly mostrarCategoria = input<boolean>(true);
}
