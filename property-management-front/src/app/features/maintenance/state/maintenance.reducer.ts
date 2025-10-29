import { createReducer, on } from '@ngrx/store';
import { MaintenanceTask } from '../../../shared/models/maintenance.model';
import * as MaintenanceActions from './maintenance.actions';

export interface MaintenanceState {
  items: MaintenanceTask[];
  selectedTask: MaintenanceTask | null;
  loading: boolean;
  error?: any;
}

export const initialState: MaintenanceState = {
  items: [],
  selectedTask: null,
  loading: false,
};

export const maintenanceReducer = createReducer(
  initialState,
  on(MaintenanceActions.loadMaintenance, (state) => ({ ...state, loading: true })),
  on(MaintenanceActions.loadMaintenanceSuccess, (state, { tasks }) => ({ ...state, loading: false, items: tasks })),
  on(MaintenanceActions.loadMaintenanceFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(MaintenanceActions.loadMaintenanceTask, (state) => ({ ...state, loading: true })),
  on(MaintenanceActions.loadMaintenanceTaskSuccess, (state, { task }) => ({ ...state, loading: false, selectedTask: task })),
  on(MaintenanceActions.loadMaintenanceTaskFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(MaintenanceActions.updateMaintenanceTask, (state) => ({ ...state, loading: true })),
  on(MaintenanceActions.updateMaintenanceTaskSuccess, (state, { task }) => ({ 
    ...state, 
    loading: false, 
    selectedTask: task,
    items: state.items.map(item => item.taskId === task.taskId ? task : item)
  })),
  on(MaintenanceActions.updateMaintenanceTaskFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(MaintenanceActions.createMaintenanceTask, (state) => ({ ...state, loading: true })),
  on(MaintenanceActions.createMaintenanceTaskSuccess, (state, { task }) => ({ 
    ...state, 
    loading: false, 
    items: [...state.items, task]
  })),
  on(MaintenanceActions.createMaintenanceTaskFailure, (state, { error }) => ({ ...state, loading: false, error })),
  
  on(MaintenanceActions.deleteMaintenanceTask, (state) => ({ ...state, loading: true })),
  on(MaintenanceActions.deleteMaintenanceTaskSuccess, (state, { taskId }) => ({ 
    ...state, 
    loading: false, 
    items: state.items.filter(item => item.taskId !== taskId)
  })),
  on(MaintenanceActions.deleteMaintenanceTaskFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
