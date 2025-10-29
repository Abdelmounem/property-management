import { createAction, props } from '@ngrx/store';
import { Tenant } from '../../../shared/models/tenant.model';

export const loadTenants = createAction('[Tenants] Load Tenants');
export const loadTenantsSuccess = createAction('[Tenants] Load Success', props<{ tenants: Tenant[] }>());
export const loadTenantsFailure = createAction('[Tenants] Load Failure', props<{ error: any }>());

export const loadTenant = createAction('[Tenants] Load Tenant', props<{ tenantId: number }>());
export const loadTenantSuccess = createAction('[Tenants] Load Tenant Success', props<{ tenant: Tenant }>());
export const loadTenantFailure = createAction('[Tenants] Load Tenant Failure', props<{ error: any }>());

export const updateTenant = createAction('[Tenants] Update Tenant', props<{ tenantId: number; tenant: Partial<Tenant> }>());
export const updateTenantSuccess = createAction('[Tenants] Update Tenant Success', props<{ tenant: Tenant }>());
export const updateTenantFailure = createAction('[Tenants] Update Tenant Failure', props<{ error: any }>());

export const createTenant = createAction('[Tenants] Create Tenant', props<{ tenant: Partial<Tenant> }>());
export const createTenantSuccess = createAction('[Tenants] Create Tenant Success', props<{ tenant: Tenant }>());
export const createTenantFailure = createAction('[Tenants] Create Tenant Failure', props<{ error: any }>());

export const deleteTenant = createAction('[Tenants] Delete Tenant', props<{ tenantId: number }>());
export const deleteTenantSuccess = createAction('[Tenants] Delete Tenant Success', props<{ tenantId: number }>());
export const deleteTenantFailure = createAction('[Tenants] Delete Tenant Failure', props<{ error: any }>());
