export interface MaintenanceTask {
  taskId: number;
  id?: number;  // Ajout pour compatibilité
  description: string;
  status: string;
  scheduledDate?: string;
  propertyId?: number;
}
