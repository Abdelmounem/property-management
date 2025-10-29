import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TenantsState } from './tenants.reducer';

export const selectTenantsFeature = createFeatureSelector<TenantsState>('tenants');

export const selectAllTenants = createSelector(selectTenantsFeature, (s) => s.items);
export const selectTenantsLoading = createSelector(selectTenantsFeature, (s) => s.loading);
export const selectSelectedTenant = createSelector(selectTenantsFeature, (s) => s.selectedTenant);
export const selectError = createSelector(selectTenantsFeature, (s) => s.error);
