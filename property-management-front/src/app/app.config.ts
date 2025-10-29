import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { propertiesFeature } from './features/properties/state/properties.reducer';
import { tenantsReducer } from './features/tenants/state/tenants.reducer';
import { maintenanceReducer } from './features/maintenance/state/maintenance.reducer';
import { PropertiesEffects } from './features/properties/state/properties.effects';
import { TenantsEffects } from './features/tenants/state/tenants.effects';
import { MaintenanceEffects } from './features/maintenance/state/maintenance.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(BrowserAnimationsModule, HttpClientModule),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideStore({
      [propertiesFeature.name]: propertiesFeature.reducer,
      tenants: tenantsReducer,
      maintenance: maintenanceReducer
    }),
    provideEffects([PropertiesEffects, TenantsEffects, MaintenanceEffects]),
    provideStoreDevtools({ maxAge: 25, connectInZone: true }),
    { provide: MAT_DATE_LOCALE, useValue: 'fr-FR' }
  ]
};
