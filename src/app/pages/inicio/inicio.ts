import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';
import { Intro } from '../../services/intro';
import { Vehiculos } from '../../services/vehiculos';

@Component({
  imports: [RouterLink, TarjetaVehiculo],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio implements OnInit, OnDestroy {
  private readonly vehiculosService = inject(Vehiculos);
  private readonly introService = inject(Intro);

  protected readonly destacados = this.vehiculosService.destacados;
  protected readonly cargando = this.vehiculosService.cargando;
  protected readonly error = this.vehiculosService.error;
  protected readonly introActiva = this.introService.introActiva;

  ngOnInit(): void {
    this.introService.iniciarSiProcede();
  }

  ngOnDestroy(): void {
    this.introService.finalizar();
  }

  protected repetirIntroDebug(): void {
    this.introService.reiniciarDemo();
  }
}
