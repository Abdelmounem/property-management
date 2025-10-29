import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Property } from '../../../shared/models/property.model';

export const PropertiesActions = createActionGroup({
  source: 'Properties',
  events: {
    'Load Properties': emptyProps(),
    'Load Properties Success': props<{ properties: Property[] }>(),
    'Load Properties Failure': props<{ error: any }>(),
    
    'Load Property': props<{ propertyId: number }>(),
    'Load Property Success': props<{ property: Property }>(),
    'Load Property Failure': props<{ error: any }>(),

    'Create Property': props<{ property: Partial<Property> }>(),
    'Create Property Success': props<{ property: Property }>(),
    'Create Property Failure': props<{ error: any }>(),

    'Update Property': props<{ propertyId: number; property: Partial<Property> }>(),
    'Update Property Success': props<{ property: Property }>(),
    'Update Property Failure': props<{ error: any }>(),

    'Delete Property': props<{ propertyId: number }>(),
    'Delete Property Success': props<{ propertyId: number }>(),
    'Delete Property Failure': props<{ error: any }>(),
  }
});
