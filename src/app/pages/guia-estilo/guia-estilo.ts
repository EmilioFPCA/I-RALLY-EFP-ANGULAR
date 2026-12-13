import { Component, signal } from '@angular/core';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';

interface ColorToken {
  nombre: string;
  variable: string;
  hex: string;
  uso: string;
  textoClaro: boolean;
}

interface EspacioToken {
  variable: string;
  rem: string;
  px: number;
}

@Component({
  imports: [CabeceraPagina],
  selector: 'app-guia-estilo',
  styleUrl: './guia-estilo.scss',
  templateUrl: './guia-estilo.html',
})
export class GuiaEstilo {
  protected readonly colorCopiado = signal<string | null>(null);
  protected readonly demoInputValor = signal<string>('Ford Mustang Fastback GT390');

  protected readonly colores: ColorToken[] = [
    {
      nombre: 'Burdeos Primario',
      variable: '$color-primary',
      hex: '#7D1928',
      uso: 'Botones primarios, acentos de marca, enlaces activos y bordes destacados.',
      textoClaro: true,
    },
    {
      nombre: 'Burdeos Hover',
      variable: '$color-primary-hover',
      hex: '#5C101C',
      uso: 'Estado hover/activo sobre elementos primarios.',
      textoClaro: true,
    },
    {
      nombre: 'Burdeos Oscuro',
      variable: '$color-primary-dark',
      hex: '#3B0B13',
      uso: 'Degradados de profundidad en footer y fondos destacados.',
      textoClaro: true,
    },
    {
      nombre: 'Burdeos Suave',
      variable: '$color-primary-soft',
      hex: '#F0DFE2',
      uso: 'Fondos suaves para estados activos y badges destacados.',
      textoClaro: false,
    },
    {
      nombre: 'Cuero / Latón',
      variable: '$color-accent',
      hex: '#A67C52',
      uso: 'Detalles cálidos, etiquetas secundarias e iconos de época.',
      textoClaro: true,
    },
    {
      nombre: 'Cuero Claro',
      variable: '$color-accent-light',
      hex: '#C49B72',
      uso: 'Foco visible sobre fondos oscuros y titulares de footer.',
      textoClaro: false,
    },
    {
      nombre: 'Gris Plata (Fondo)',
      variable: '$color-bg',
      hex: '#DFE1E4',
      uso: 'Fondo principal de toda la aplicación.',
      textoClaro: false,
    },
    {
      nombre: 'Gris Perla (Superficie)',
      variable: '$color-surface',
      hex: '#F4F5F6',
      uso: 'Tarjetas, paneles laterales, fichas técnicas y formularios.',
      textoClaro: false,
    },
    {
      nombre: 'Cromo Metálico',
      variable: '$color-chrome',
      hex: '#AEB1B5',
      uso: 'Bordes de tarjetas, campos de formulario y divisores.',
      textoClaro: false,
    },
    {
      nombre: 'Grafito',
      variable: '$color-chrome-dark',
      hex: '#6E7175',
      uso: 'Bordes secundarios e indicadores metálicos.',
      textoClaro: true,
    },
    {
      nombre: 'Obsidiana (Oscuro)',
      variable: '$color-dark',
      hex: '#141213',
      uso: 'Header, footer, hero y tarjetas de contraste alto.',
      textoClaro: true,
    },
    {
      nombre: 'Texto Principal',
      variable: '$color-text',
      hex: '#1C191A',
      uso: 'Titulares y cuerpo de texto sobre fondos claros (WCAG AAA).',
      textoClaro: true,
    },
    {
      nombre: 'Error / Validación',
      variable: '$color-error',
      hex: '#B3261E',
      uso: 'Mensajes y bordes de error en formularios.',
      textoClaro: true,
    },
    {
      nombre: 'Éxito / Confirmación',
      variable: '$color-success',
      hex: '#2E6F40',
      uso: 'Estados confirmados e inscripciones válidas.',
      textoClaro: true,
    },
  ];

  protected readonly espaciados: EspacioToken[] = [
    { variable: '$space-2xs', rem: '0.25rem', px: 4 },
    { variable: '$space-xs', rem: '0.5rem', px: 8 },
    { variable: '$space-sm', rem: '0.75rem', px: 12 },
    { variable: '$space-md', rem: '1rem', px: 16 },
    { variable: '$space-lg', rem: '1.5rem', px: 24 },
    { variable: '$space-xl', rem: '2rem', px: 32 },
    { variable: '$space-2xl', rem: '3rem', px: 48 },
    { variable: '$space-3xl', rem: '4.5rem', px: 72 },
  ];

  protected copiarHex(hex: string): void {
    navigator.clipboard?.writeText(hex).catch(() => {});
    this.colorCopiado.set(hex);
    setTimeout(() => {
      if (this.colorCopiado() === hex) {
        this.colorCopiado.set(null);
      }
    }, 1500);
  }

  protected actualizarDemoInput(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.demoInputValor.set(input.value);
  }
}
