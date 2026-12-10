export interface Etapa {
  id: number;
  hora: string;
  titulo: string;
  ubicacion: string;
  tipo: 'Salida' | 'Enlace' | 'Reagrupamiento' | 'Regularidad' | 'Meta';
  distanciaKm: number;
  descripcion: string;
  coordenadas: string;
  lat: number;
  lng: number;
}
