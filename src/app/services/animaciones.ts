import { Service } from '@angular/core';

@Service()
export class Animaciones {
  // Tiempo que permanece la intro del Hero a pantalla completa antes de mostrar el contenido
  readonly introDuracionMs = 3000;

  // Duración del giro 3D al pasar de página en el cuaderno del vehículo (sincronizada con el SCSS)
  readonly cuadernoPasoMs = 280;

  // Pausa breve tras navegar al siguiente vehículo para completar la vuelta de la página
  readonly cuadernoReboteMs = 60;
}
