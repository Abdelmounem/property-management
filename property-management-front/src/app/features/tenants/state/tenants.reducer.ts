import { createReducer, on } from '@ngrx/store';
import { Tenant } from '../../../shared/models/tenant.model';
import * as TenantsActions from './tenants.actions';

export interface TenantsState {
  items: Tenant[];
  selectedTenant: Tenant | null;
  loading: boolean;
  error?: any;
}

export const initialState: TenantsState = {
  items: [],
  selectedTenant: null,
  loading: false,
};

export const tenantsReducer = createReducer(
  initialState,
  on(TenantsActions.loadTenants, (state) => ({ ...state, loading: true })),
  on(TenantsActions.loadTenantsSuccess, (state, { tenants }) => ({ ...state, loading: false, items: tenants })),
  on(TenantsActions.loadTenantsFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(TenantsActions.loadTenant, (state) => ({ ...state, loading: true })),
  on(TenantsActions.loadTenantSuccess, (state, { tenant }) => ({ ...state, loading: false, selectedTenant: tenant })),
  on(TenantsActions.loadTenantFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(TenantsActions.updateTenant, (state) => ({ ...state, loading: true })),
  on(TenantsActions.updateTenantSuccess, (state, { tenant }) => ({ 
    ...state, 
    loading: false, 
    selectedTenant: tenant,
    items: state.items.map(item => item.id === tenant.id ? tenant : item)
  })),
  on(TenantsActions.updateTenantFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(TenantsActions.createTenant, (state) => ({ ...state, loading: true })),
  on(TenantsActions.createTenantSuccess, (state, { tenant }) => ({ 
    ...state, 
    loading: false, 
    items: [...state.items, tenant]
  })),
  on(TenantsActions.createTenantFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(TenantsActions.deleteTenant, (state) => ({ ...state, loading: true })),
  on(TenantsActions.deleteTenantSuccess, (state, { tenantId }) => ({ 
    ...state, 
    loading: false, 
    items: state.items.filter(item => item.id !== tenantId)
  })),
  on(TenantsActions.deleteTenantFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
