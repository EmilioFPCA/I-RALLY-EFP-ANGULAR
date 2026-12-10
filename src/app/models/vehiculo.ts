export type CategoriaVehiculo =
  | 'Deportivo Clásico'
  | 'Rally Histórico'
  | 'Gran Turismo'
  | 'Clásico Popular';

export interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  decada: string;
  categoria: CategoriaVehiculo;
  potenciaCv: number;
  cilindrada: string;
  pesoKg: number;
  dorsal: string;
  destacado: boolean;
  imagen: string;
  resumen: string;
  historial: string;
}
