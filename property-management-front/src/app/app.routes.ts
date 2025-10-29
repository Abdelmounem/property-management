import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'properties',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/properties/properties-list.component').then((m) => m.PropertiesListComponent),
      },
      {
        path: 'create',
        loadComponent: () => import('./features/properties/components/property-form.component').then((m) => m.PropertyFormComponent),
      },
      {
        path: ':id',
        loadComponent: () => import('./features/properties/components/property-detail.component').then((m) => m.PropertyDetailComponent),
      },
      {
        path: ':id/edit',
        loadComponent: () => import('./features/properties/components/property-form.component').then((m) => m.PropertyFormComponent),
      }
    ]
  },
  {
    path: 'tenants',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/tenants/tenants-list.component').then((m) => m.TenantsListComponent),
      },
      {
        path: 'create',
        loadComponent: () => import('./features/tenants/tenants-form.component').then((m) => m.TenantsFormComponent),
      },
      {
        path: ':id',
        loadComponent: () => import('./features/tenants/components/tenant-detail.component').then((m) => m.TenantDetailComponent),
      },
      {
        path: ':id/edit',
        loadComponent: () => import('./features/tenants/tenants-form.component').then((m) => m.TenantsFormComponent),
      }
    ]
  },
  {
    path: 'maintenance',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/maintenance/maintenance-list.component').then((m) => m.MaintenanceListComponent),
      },
      {
        path: 'create',
        loadComponent: () => import('./features/maintenance/maintenance-form.component').then((m) => m.MaintenanceFormComponent),
      },
      {
        path: ':id',
        loadComponent: () => import('./features/maintenance/components/maintenance-detail.component').then((m) => m.MaintenanceDetailComponent),
      },
      {
        path: ':id/edit',
        loadComponent: () => import('./features/maintenance/maintenance-form.component').then((m) => m.MaintenanceFormComponent),
      }
    ]
  }
];
