import { createSelector } from '@ngrx/store';
import { propertiesFeature } from './properties.reducer';

export const {
  selectPropertiesState,
  selectLoading,
  selectError,
  selectSelectedPropertyId,
} = propertiesFeature;

export const selectAllProperties = createSelector(
  selectPropertiesState,
  (state) => Object.values(state.entities).filter((property): property is NonNullable<typeof property> => property != null)
);

export const selectSelectedProperty = createSelector(
  selectPropertiesState,
  (state) => state.selectedPropertyId ? state.entities[state.selectedPropertyId] : null
);
