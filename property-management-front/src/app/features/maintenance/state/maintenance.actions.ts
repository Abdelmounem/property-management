import { createAction, props } from '@ngrx/store';
import { MaintenanceTask } from '../../../shared/models/maintenance.model';

export const loadMaintenance = createAction('[Maintenance] Load');
export const loadMaintenanceSuccess = createAction('[Maintenance] Load Success', props<{ tasks: MaintenanceTask[] }>());
export const loadMaintenanceFailure = createAction('[Maintenance] Load Failure', props<{ error: any }>());

export const loadMaintenanceTask = createAction('[Maintenance] Load Task', props<{ taskId: number }>());
export const loadMaintenanceTaskSuccess = createAction('[Maintenance] Load Task Success', props<{ task: MaintenanceTask }>());
export const loadMaintenanceTaskFailure = createAction('[Maintenance] Load Task Failure', props<{ error: any }>());

export const updateMaintenanceTask = createAction('[Maintenance] Update Task', props<{ taskId: number; task: Partial<MaintenanceTask> }>());
export const updateMaintenanceTaskSuccess = createAction('[Maintenance] Update Task Success', props<{ task: MaintenanceTask }>());
export const updateMaintenanceTaskFailure = createAction('[Maintenance] Update Task Failure', props<{ error: any }>());

export const createMaintenanceTask = createAction('[Maintenance] Create Task', props<{ task: Partial<MaintenanceTask> }>());
export const createMaintenanceTaskSuccess = createAction('[Maintenance] Create Task Success', props<{ task: MaintenanceTask }>());
export const createMaintenanceTaskFailure = createAction('[Maintenance] Create Task Failure', props<{ error: any }>());

export const deleteMaintenanceTask = createAction('[Maintenance] Delete Task', props<{ taskId: number }>());
export const deleteMaintenanceTaskSuccess = createAction('[Maintenance] Delete Task Success', props<{ taskId: number }>());
export const deleteMaintenanceTaskFailure = createAction('[Maintenance] Delete Task Failure', props<{ error: any }>());
