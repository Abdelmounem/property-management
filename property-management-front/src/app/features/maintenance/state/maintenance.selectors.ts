import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MaintenanceState } from './maintenance.reducer';

export const selectMaintenanceFeature = createFeatureSelector<MaintenanceState>('maintenance');

export const selectAllMaintenance = createSelector(selectMaintenanceFeature, (s) => s.items);
export const selectMaintenanceLoading = createSelector(selectMaintenanceFeature, (s) => s.loading);
export const selectSelectedMaintenanceTask = createSelector(selectMaintenanceFeature, (s) => s.selectedTask);
export const selectMaintenanceError = createSelector(selectMaintenanceFeature, (s) => s.error);
