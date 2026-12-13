import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cabecera-pagina',
  styleUrl: './cabecera-pagina.scss',
  templateUrl: './cabecera-pagina.html',
})
export class CabeceraPagina {
  readonly eyebrow = input.required<string>();
  readonly titulo = input.required<string>();
  readonly subtitulo = input.required<string>();
  readonly tituloId = input<string>('titulo-pagina');
}
