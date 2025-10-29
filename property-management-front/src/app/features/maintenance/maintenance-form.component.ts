import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MaintenanceTask } from '../../shared/models/maintenance.model';
import * as MaintenanceActions from './state/maintenance.actions';
import * as MaintenanceSelectors from './state/maintenance.selectors';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-maintenance-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="form-container">
      <div class="header">
        <h2>{{ isEdit ? 'Modifier' : 'Créer' }} une tâche de maintenance</h2>
        <button mat-raised-button [routerLink]="['/maintenance']">
          Retour
        </button>
      </div>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Description</mat-label>
              <input matInput formControlName="description" placeholder="Description">
              <mat-error *ngIf="form.get('description')?.hasError('required')">Description requise</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Statut</mat-label>
              <mat-select formControlName="status">
                <mat-option value="PENDING">En attente</mat-option>
                <mat-option value="IN_PROGRESS">En cours</mat-option>
                <mat-option value="COMPLETED">Terminée</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Date prévue</mat-label>
              <input matInput [matDatepicker]="sd" formControlName="scheduledDate">
              <mat-datepicker-toggle matIconSuffix [for]="sd"></mat-datepicker-toggle>
              <mat-datepicker #sd></mat-datepicker>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Property ID</mat-label>
              <input matInput type="number" formControlName="propertyId">
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
                {{ isEdit ? 'Modifier' : 'Créer' }}
              </button>
              <button mat-stroked-button type="button" [routerLink]="['/maintenance']">Annuler</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [
    `:host{display:block;padding:16px} .form-container{max-width:800px;margin:0 auto}.header{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px} mat-card{padding:24px} form{display:flex;flex-direction:column;gap:16px} mat-form-field{width:100%} .form-actions{display:flex;gap:12px;margin-top:8px}`
  ]
})
export class MaintenanceFormComponent implements OnInit {
  form: any;
  isEdit = false;
  taskId: number | null = null;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(private fb: FormBuilder, private store: Store, private router: Router, private route: ActivatedRoute) {
    this.form = this.fb.group({
      description: ['', Validators.required],
      status: ['PENDING'],
      scheduledDate: [null],
      propertyId: [null]
    });

    this.loading$ = this.store.select(MaintenanceSelectors.selectMaintenanceLoading);
    this.error$ = this.store.select(MaintenanceSelectors.selectMaintenanceError);
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.taskId = Number(id);
      this.store.dispatch(MaintenanceActions.loadMaintenanceTask({ taskId: this.taskId }));
      
      this.store.select(MaintenanceSelectors.selectSelectedMaintenanceTask).subscribe(task => {
        if (task) {
          this.form.patchValue({
            description: task.description,
            status: task.status,
            scheduledDate: task.scheduledDate ? new Date(task.scheduledDate) : null,
            propertyId: task.propertyId
          });
        }
      });
    }
  }



  onSubmit() {
    if (this.form.valid) {
      const payload: any = { ...this.form.value };
      if (payload.scheduledDate) payload.scheduledDate = (payload.scheduledDate as Date).toISOString().split('T')[0];

      if (this.isEdit && this.taskId) {
        this.store.dispatch(MaintenanceActions.updateMaintenanceTask({ taskId: this.taskId, task: payload }));
      } else {
        this.store.dispatch(MaintenanceActions.createMaintenanceTask({ task: payload }));
      }
      
      this.router.navigate(['/maintenance']);
    }
  }
}
