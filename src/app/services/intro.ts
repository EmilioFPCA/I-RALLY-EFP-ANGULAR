import { DOCUMENT } from '@angular/common';
import { Service, inject, signal } from '@angular/core';
import { Animaciones } from './animaciones';

const CLAVE_INTRO_VISTA = 'irally_intro_vista';

@Service()
export class Intro {
  private readonly document = inject(DOCUMENT);
  private readonly animaciones = inject(Animaciones);
  private temporizador: ReturnType<typeof setTimeout> | null = null;

  private readonly _introActiva = signal<boolean>(false);
  readonly introActiva = this._introActiva.asReadonly();

  iniciarSiProcede(): void {
    const yaVista = sessionStorage.getItem(CLAVE_INTRO_VISTA) === '1';
    const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (yaVista || movimientoReducido) {
      sessionStorage.setItem(CLAVE_INTRO_VISTA, '1');
      this._introActiva.set(false);
      return;
    }

    this._introActiva.set(true);
    this.document.body.classList.add('sin-scroll');

    this.temporizador = setTimeout(() => {
      this.finalizar();
    }, this.animaciones.introDuracionMs);
  }

  reiniciarDemo(): void {
    this.finalizar();
    sessionStorage.removeItem(CLAVE_INTRO_VISTA);
    window.scrollTo({ top: 0 });
    this._introActiva.set(true);
    this.document.body.classList.add('sin-scroll');

    this.temporizador = setTimeout(() => {
      this.finalizar();
    }, this.animaciones.introDuracionMs);
  }

  finalizar(): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
      this.temporizador = null;
    }
    sessionStorage.setItem(CLAVE_INTRO_VISTA, '1');
    this._introActiva.set(false);
    this.document.body.classList.remove('sin-scroll');
  }
}
