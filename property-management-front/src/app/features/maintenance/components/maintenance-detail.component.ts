import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MaintenanceTask } from '../../../shared/models/maintenance.model';
import * as MaintenanceActions from '../state/maintenance.actions';
import * as MaintenanceSelectors from '../state/maintenance.selectors';

@Component({
  selector: 'app-maintenance-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="maintenance-detail-container">
      <div class="header">
        <h2>Détails de la tâche de maintenance</h2>
        <div class="actions">
          <button mat-raised-button color="primary" [routerLink]="['edit']">
            <mat-icon>edit</mat-icon>
            Modifier
          </button>
          <button mat-raised-button [routerLink]="['/maintenance']">
            Retour
          </button>
        </div>
      </div>

      <ng-container *ngIf="loading$ | async">
        <mat-spinner diameter="40" class="loading-spinner"></mat-spinner>
      </ng-container>

      <ng-container *ngIf="task$ | async as task">
        <mat-card>
          <mat-card-content>
            <div class="maintenance-info">
              <div class="info-row">
                <strong>Identifiant:</strong>
                <span>{{task.taskId}}</span>
              </div>
              <div class="info-row">
                <strong>Description:</strong>
                <span>{{task.description}}</span>
              </div>
              <div class="info-row">
                <strong>Statut:</strong>
                <span class="task-status" 
                     [class.pending]="task.status === 'PENDING'"
                     [class.in-progress]="task.status === 'IN_PROGRESS'" 
                     [class.completed]="task.status === 'COMPLETED'">
                  {{getStatusDisplay(task.status)}}
                </span>
              </div>
              <div class="info-row" *ngIf="task.scheduledDate">
                <strong>Date prévue:</strong>
                <span>{{task.scheduledDate | date}}</span>
              </div>
              <div class="info-row" *ngIf="task.propertyId">
                <strong>Propriété ID:</strong>
                <span>{{task.propertyId}}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </ng-container>
    </div>
  `,
  styles: [`
    .maintenance-detail-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .actions {
      display: flex;
      gap: 10px;
    }

    .loading-spinner {
      margin: 20px auto;
    }

    .maintenance-info {
      display: grid;
      gap: 15px;
    }

    .info-row {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: 10px;
      align-items: center;
    }

    .task-status {
      padding: 4px 8px;
      border-radius: 4px;
      font-weight: 500;
    }

    .task-status.pending {
      background-color: #fff3e0;
      color: #f57c00;
    }

    .task-status.in-progress {
      background-color: #e3f2fd;
      color: #1976d2;
    }

    .task-status.completed {
      background-color: #e8f5e8;
      color: #2e7d32;
    }

    .error-message {
      color: red;
      margin-top: 10px;
    }

    mat-card {
      margin-top: 20px;
    }
  `]
})
export class MaintenanceDetailComponent implements OnInit {
  task$: Observable<MaintenanceTask | null>;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.task$ = this.store.select(MaintenanceSelectors.selectSelectedMaintenanceTask) as Observable<MaintenanceTask | null>;
    this.loading$ = this.store.select(MaintenanceSelectors.selectMaintenanceLoading);
    this.error$ = this.store.select(MaintenanceSelectors.selectMaintenanceError);
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const taskId = Number(params.get('id'));
      if (taskId) {
        this.store.dispatch(MaintenanceActions.loadMaintenanceTask({ taskId }));
      }
    });
  }

  getStatusDisplay(status: string): string {
    switch (status) {
      case 'PENDING': return 'En attente';
      case 'IN_PROGRESS': return 'En cours';
      case 'COMPLETED': return 'Terminé';
      default: return status;
    }
  }

  deleteTask() {
    const taskId = Number(this.route.snapshot.paramMap.get('id'));
    if (taskId && confirm('Êtes-vous sûr de vouloir supprimer cette tâche de maintenance ?')) {
      this.store.dispatch(MaintenanceActions.deleteMaintenanceTask({ taskId }));
      this.router.navigate(['/maintenance']);
    }
  }
}