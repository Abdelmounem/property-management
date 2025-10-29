import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { MaintenanceService } from '../maintenance.service';
import * as MaintenanceActions from './maintenance.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class MaintenanceEffects {
  load$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(MaintenanceService);
    return actions.pipe(
      ofType(MaintenanceActions.loadMaintenance),
      mergeMap(() =>
        svc.list().pipe(
          map((tasks) => MaintenanceActions.loadMaintenanceSuccess({ tasks })),
          catchError((error) => of(MaintenanceActions.loadMaintenanceFailure({ error })))
        )
      )
    );
  });

  loadTask$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(MaintenanceService);
    return actions.pipe(
      ofType(MaintenanceActions.loadMaintenanceTask),
      mergeMap(({ taskId }) =>
        svc.get(taskId).pipe(
          map((task) => MaintenanceActions.loadMaintenanceTaskSuccess({ task })),
          catchError((error) => of(MaintenanceActions.loadMaintenanceTaskFailure({ error })))
        )
      )
    );
  });

  updateTask$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(MaintenanceService);
    return actions.pipe(
      ofType(MaintenanceActions.updateMaintenanceTask),
      mergeMap(({ taskId, task }) =>
        svc.update(taskId, task).pipe(
          map((updatedTask) => MaintenanceActions.updateMaintenanceTaskSuccess({ task: updatedTask })),
          catchError((error) => of(MaintenanceActions.updateMaintenanceTaskFailure({ error })))
        )
      )
    );
  });

  createTask$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(MaintenanceService);
    return actions.pipe(
      ofType(MaintenanceActions.createMaintenanceTask),
      mergeMap(({ task }) =>
        svc.create(task).pipe(
          map((createdTask) => MaintenanceActions.createMaintenanceTaskSuccess({ task: createdTask })),
          catchError((error) => of(MaintenanceActions.createMaintenanceTaskFailure({ error })))
        )
      )
    );
  });

  deleteTask$ = createEffect(() => {
    const actions = inject(Actions);
    const svc = inject(MaintenanceService);
    return actions.pipe(
      ofType(MaintenanceActions.deleteMaintenanceTask),
      mergeMap(({ taskId }) =>
        svc.delete(taskId).pipe(
          map(() => MaintenanceActions.deleteMaintenanceTaskSuccess({ taskId })),
          catchError((error) => of(MaintenanceActions.deleteMaintenanceTaskFailure({ error })))
        )
      )
    );
  });

  constructor() {}
}
