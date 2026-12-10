import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Vehiculo } from '../models/vehiculo';
import { Vehiculos } from '../services/vehiculos';

export const vehiculoResolver: ResolveFn<Vehiculo | RedirectCommand> = (route) => {
  const vehiculosService = inject(Vehiculos);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    return new RedirectCommand(router.parseUrl('/catalogo'));
  }

  return vehiculosService.asegurarCarga().pipe(
    map((lista) => {
      const encontrado = lista.find((vehiculo) => vehiculo.id === id);
      return encontrado ?? new RedirectCommand(router.parseUrl('/catalogo'));
    }),
  );
};
