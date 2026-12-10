import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { vehiculoResolver } from './resolvers/vehiculo-resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'inicio',
    title: 'Inicio · I Rally Classic Motor',
    component: Inicio,
  },
  {
    path: 'catalogo',
    title: 'Catálogo · I Rally Classic Motor',
    loadComponent: () => import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'catalogo/:id',
    title: 'Ficha Técnica · I Rally Classic Motor',
    resolve: { vehiculo: vehiculoResolver },
    loadComponent: () =>
      import('./pages/detalle-vehiculo/detalle-vehiculo').then((m) => m.DetalleVehiculo),
  },
  {
    path: 'itinerario',
    title: 'Itinerario · I Rally Classic Motor',
    loadComponent: () => import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
  },
  // Próximas rutas: inscripcion, guia-estilo, no-encontrado
  { path: '**', redirectTo: 'inicio' },
];
