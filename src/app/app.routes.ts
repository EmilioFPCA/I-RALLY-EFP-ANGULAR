import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';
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
  {
    path: 'inscripcion',
    title: 'Inscripción · I Rally Classic Motor',
    loadComponent: () => import('./pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de Estilo · I Rally Classic Motor',
    loadComponent: () => import('./pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
  },
  // Siempre la última ruta
  {
    path: '**',
    title: 'No encontrada · I Rally Classic Motor',
    component: NoEncontrado,
  },
];
