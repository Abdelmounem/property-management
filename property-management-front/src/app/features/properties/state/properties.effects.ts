import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { PropertiesService } from '../properties.service';
import { PropertiesActions } from './properties.actions';

@Injectable()
export class PropertiesEffects {
  loadProperties$ = createEffect(() => {
    const actions = inject(Actions);
    const propertiesService = inject(PropertiesService);
    return actions.pipe(
      ofType(PropertiesActions.loadProperties),
      switchMap(() =>
        propertiesService.list().pipe(
          map((properties) => PropertiesActions.loadPropertiesSuccess({ properties })),
          catchError((error) => of(PropertiesActions.loadPropertiesFailure({ error })))
        )
      )
    );
  });

  loadProperty$ = createEffect(() => {
    const actions = inject(Actions);
    const propertiesService = inject(PropertiesService);
    return actions.pipe(
      ofType(PropertiesActions.loadProperty),
      switchMap(({ propertyId }) =>
        propertiesService.get(propertyId).pipe(
          map((property) => PropertiesActions.loadPropertySuccess({ property })),
          catchError((error) => of(PropertiesActions.loadPropertyFailure({ error })))
        )
      )
    );
  });

  createProperty$ = createEffect(() => {
    const actions = inject(Actions);
    const propertiesService = inject(PropertiesService);
    return actions.pipe(
      ofType(PropertiesActions.createProperty),
      switchMap(({ property }) =>
        propertiesService.create(property).pipe(
          map((newProperty) => PropertiesActions.createPropertySuccess({ property: newProperty })),
          catchError((error) => of(PropertiesActions.createPropertyFailure({ error })))
        )
      )
    );
  });

  updateProperty$ = createEffect(() => {
    const actions = inject(Actions);
    const propertiesService = inject(PropertiesService);
    return actions.pipe(
      ofType(PropertiesActions.updateProperty),
      switchMap(({ propertyId, property }) =>
        propertiesService.update(propertyId, property).pipe(
          map((updatedProperty) => PropertiesActions.updatePropertySuccess({ property: updatedProperty })),
          catchError((error) => of(PropertiesActions.updatePropertyFailure({ error })))
        )
      )
    );
  });

  deleteProperty$ = createEffect(() => {
    const actions = inject(Actions);
    const propertiesService = inject(PropertiesService);
    return actions.pipe(
      ofType(PropertiesActions.deleteProperty),
      switchMap(({ propertyId }) =>
        propertiesService.delete(propertyId).pipe(
          map(() => PropertiesActions.deletePropertySuccess({ propertyId })),
          catchError((error) => of(PropertiesActions.deletePropertyFailure({ error })))
        )
      )
    );
  });

  navigateAfterCreate$ = createEffect(() => {
    const actions = inject(Actions);
    const router = inject(Router);
    return actions.pipe(
      ofType(PropertiesActions.createPropertySuccess),
      tap(() => router.navigate(['/properties']))
    );
  }, { dispatch: false });

  navigateAfterUpdate$ = createEffect(() => {
    const actions = inject(Actions);
    const router = inject(Router);
    return actions.pipe(
      ofType(PropertiesActions.updatePropertySuccess),
      tap(() => router.navigate(['/properties']))
    );
  }, { dispatch: false });

  navigateAfterDelete$ = createEffect(() => {
    const actions = inject(Actions);
    const router = inject(Router);
    return actions.pipe(
      ofType(PropertiesActions.deletePropertySuccess),
      tap(() => router.navigate(['/properties']))
    );
  }, { dispatch: false });

  constructor() {}
}
