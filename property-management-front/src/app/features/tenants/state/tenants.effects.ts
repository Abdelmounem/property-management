import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TenantsService } from '../tenants.service';
import * as TenantsActions from './tenants.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class TenantsEffects {
  load$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(TenantsService);
    return actions.pipe(
      ofType(TenantsActions.loadTenants),
      mergeMap(() => {
        return svc.list().pipe(
          map((tenants) => TenantsActions.loadTenantsSuccess({ tenants })),
          catchError((error) => of(TenantsActions.loadTenantsFailure({ error })))
        );
      })
    );
  });

  loadTenant$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(TenantsService);
    return actions.pipe(
      ofType(TenantsActions.loadTenant),
      mergeMap(({ tenantId }) => {
        return svc.get(tenantId).pipe(
          map((tenant) => TenantsActions.loadTenantSuccess({ tenant })),
          catchError((error) => of(TenantsActions.loadTenantFailure({ error })))
        );
      })
    );
  });

  updateTenant$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(TenantsService);
    return actions.pipe(
      ofType(TenantsActions.updateTenant),
      mergeMap(({ tenantId, tenant }) => {
        return svc.update(tenantId, tenant).pipe(
          map((updatedTenant) => TenantsActions.updateTenantSuccess({ tenant: updatedTenant })),
          catchError((error) => of(TenantsActions.updateTenantFailure({ error })))
        );
      })
    );
  });

  createTenant$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(TenantsService);
    return actions.pipe(
      ofType(TenantsActions.createTenant),
      mergeMap(({ tenant }) => {
        return svc.create(tenant).pipe(
          map((createdTenant) => TenantsActions.createTenantSuccess({ tenant: createdTenant })),
          catchError((error) => of(TenantsActions.createTenantFailure({ error })))
        );
      })
    );
  });

  deleteTenant$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(TenantsService);
    return actions.pipe(
      ofType(TenantsActions.deleteTenant),
      mergeMap(({ tenantId }) => {
        return svc.delete(tenantId).pipe(
          map(() => TenantsActions.deleteTenantSuccess({ tenantId })),
          catchError((error) => of(TenantsActions.deleteTenantFailure({ error })))
        );
      })
    );
  });

  constructor() {}
}
