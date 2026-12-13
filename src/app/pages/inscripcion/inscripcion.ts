import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { CategoriaVehiculo, Vehiculo } from '../../models/vehiculo';
import { Vehiculos } from '../../services/vehiculos';

const MAX_TAMANO_IMAGEN_BYTES = 5 * 1024 * 1024; // 5 MB
const TIPOS_IMAGEN_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp'];

@Component({
  imports: [ReactiveFormsModule, RouterLink, CabeceraPagina],
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.scss',
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  private readonly fb = inject(FormBuilder);
  private readonly vehiculosService = inject(Vehiculos);

  protected readonly categorias: CategoriaVehiculo[] = [
    'Deportivo Clásico',
    'Rally Histórico',
    'Gran Turismo',
    'Clásico Popular',
  ];

  // Estado de la imagen subida y de la confirmación
  protected readonly vistaPreviaImagen = signal<string | null>(null);
  protected readonly nombreArchivoImagen = signal<string | null>(null);
  protected readonly errorImagen = signal<string | null>(null);
  protected readonly vehiculoInscrito = signal<Vehiculo | null>(null);
  protected readonly nombreParticipanteInscrito = signal<string>('');
  protected readonly fechaHoy = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  protected readonly formulario = this.fb.nonNullable.group({
    // Datos del participante
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)]],
    club: [''],

    // Datos del vehículo
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    anio: [1974, [Validators.required, Validators.min(1920), Validators.max(1995)]],
    categoria: ['Deportivo Clásico' as CategoriaVehiculo, [Validators.required]],
    potenciaCv: [150, [Validators.required, Validators.min(25), Validators.max(1000)]],
    cilindrada: ['', [Validators.required, Validators.minLength(3)]],
    pesoKg: [1100, [Validators.required, Validators.min(400), Validators.max(3000)]],
    matricula: ['', [Validators.required, Validators.minLength(5)]],
    resumen: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(220)]],

    // Reglamento
    aceptaReglamento: [false, [Validators.requiredTrue]],
  });

  protected campoInvalido(nombreCampo: keyof typeof this.formulario.controls): boolean {
    const control = this.formulario.controls[nombreCampo];
    return control.invalid && (control.touched || control.dirty);
  }

  protected alSeleccionarImagen(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    const archivo = input.files?.[0];
    this.errorImagen.set(null);

    if (!archivo) {
      return;
    }

    if (!TIPOS_IMAGEN_PERMITIDOS.includes(archivo.type)) {
      this.errorImagen.set('Formato no válido. Usa JPG, PNG o WebP.');
      input.value = '';
      return;
    }

    if (archivo.size > MAX_TAMANO_IMAGEN_BYTES) {
      this.errorImagen.set('La imagen supera el límite máximo de 5 MB.');
      input.value = '';
      return;
    }

    this.nombreArchivoImagen.set(archivo.name);

    const lector = new FileReader();
    lector.onload = () => {
      if (typeof lector.result === 'string') {
        this.vistaPreviaImagen.set(lector.result);
      }
    };
    lector.readAsDataURL(archivo);
  }

  protected quitarImagen(inputArchivo: HTMLInputElement): void {
    this.vistaPreviaImagen.set(null);
    this.nombreArchivoImagen.set(null);
    this.errorImagen.set(null);
    inputArchivo.value = '';
  }

  protected enviarInscripcion(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const valores = this.formulario.getRawValue();
    const imagenFinal = this.vistaPreviaImagen() ?? 'images/vehiculos/ford-mustang-gt390.jpg';

    const registrado = this.vehiculosService.registrarVehiculo({
      marca: valores.marca.trim(),
      modelo: valores.modelo.trim(),
      anio: Number(valores.anio),
      categoria: valores.categoria,
      potenciaCv: Number(valores.potenciaCv),
      cilindrada: valores.cilindrada.trim(),
      pesoKg: Number(valores.pesoKg),
      imagen: imagenFinal,
      resumen: valores.resumen.trim(),
      historial: `Inscrito por ${valores.nombre.trim()}${valores.club.trim() ? ' (' + valores.club.trim() + ')' : ''} con matrícula ${valores.matricula.trim().toUpperCase()} para el I Rally Classic Motor.`,
    });

    this.nombreParticipanteInscrito.set(valores.nombre.trim());
    this.vehiculoInscrito.set(registrado);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected nuevaInscripcion(): void {
    this.vehiculoInscrito.set(null);
    this.vistaPreviaImagen.set(null);
    this.nombreArchivoImagen.set(null);
    this.errorImagen.set(null);
    this.formulario.reset({
      anio: 1974,
      categoria: 'Deportivo Clásico',
      potenciaCv: 150,
      pesoKg: 1100,
      aceptaReglamento: false,
    });
  }
}
