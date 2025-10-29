import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Property } from '../../../shared/models/property.model';
import { PropertiesActions } from './properties.actions';

export interface PropertiesState extends EntityState<Property> {
  selectedPropertyId: number | null;
  loading: boolean;
  error: any;
}

export const propertiesAdapter: EntityAdapter<Property> = createEntityAdapter<Property>({
  selectId: (property: Property) => property.id!
});

const initialState: PropertiesState = propertiesAdapter.getInitialState({
  selectedPropertyId: null,
  loading: false,
  error: null
});

export const propertiesFeature = createFeature({
  name: 'properties',
  reducer: createReducer(
    initialState,
    on(PropertiesActions.loadProperties, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(PropertiesActions.loadPropertiesSuccess, (state, { properties }) =>
      propertiesAdapter.setAll(properties, { ...state, loading: false })
    ),
    on(PropertiesActions.loadPropertiesFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),

    on(PropertiesActions.loadProperty, (state, { propertyId }) => ({
      ...state,
      selectedPropertyId: propertyId,
      loading: true,
      error: null
    })),
    on(PropertiesActions.loadPropertySuccess, (state, { property }) =>
      propertiesAdapter.upsertOne(property, { ...state, loading: false })
    ),
    on(PropertiesActions.loadPropertyFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),

    on(PropertiesActions.createProperty, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(PropertiesActions.createPropertySuccess, (state, { property }) =>
      propertiesAdapter.addOne(property, { ...state, loading: false })
    ),
    on(PropertiesActions.createPropertyFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),

    on(PropertiesActions.updateProperty, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(PropertiesActions.updatePropertySuccess, (state, { property }) =>
      propertiesAdapter.updateOne(
        { id: property.id!, changes: property },
        { ...state, loading: false }
      )
    ),
    on(PropertiesActions.updatePropertyFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    })),

    on(PropertiesActions.deleteProperty, (state) => ({
      ...state,
      loading: true,
      error: null
    })),
    on(PropertiesActions.deletePropertySuccess, (state, { propertyId }) =>
      propertiesAdapter.removeOne(propertyId, { ...state, loading: false })
    ),
    on(PropertiesActions.deletePropertyFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error
    }))
  )
});

export const {
  selectAll: selectAllProperties,
  selectEntities: selectPropertyEntities,
  selectIds: selectPropertyIds,
  selectTotal: selectTotalProperties
} = propertiesAdapter.getSelectors();
