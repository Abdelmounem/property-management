import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Tenant } from '../../../shared/models/tenant.model';
import * as TenantsActions from '../state/tenants.actions';
import * as TenantsSelectors from '../state/tenants.selectors';

@Component({
  selector: 'app-tenant-detail',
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
    <div class="tenant-detail-container">
      <div class="header">
        <h2>Détails du locataire</h2>
        <div class="actions">
          <button mat-raised-button color="primary" [routerLink]="['edit']">
            <mat-icon>edit</mat-icon>
            Modifier
          </button>
          <button mat-raised-button [routerLink]="['/tenants']">
            Retour
          </button>
        </div>
      </div>

      <ng-container *ngIf="loading$ | async">
        <mat-spinner diameter="40" class="loading-spinner"></mat-spinner>
      </ng-container>

      <ng-container *ngIf="tenant$ | async as tenant">
        <mat-card>
          <mat-card-content>
            <div class="tenant-info">
              <div class="info-row">
                <strong>Identifiant:</strong>
                <span>{{tenant.id}}</span>
              </div>
              <div class="info-row">
                <strong>Nom:</strong>
                <span>{{tenant.name}}</span>
              </div>
              <div class="info-row">
                <strong>Email:</strong>
                <span>{{tenant.email}}</span>
              </div>
              <div class="info-row">
                <strong>Téléphone:</strong>
                <span>{{tenant.phone}}</span>
              </div>
              <div class="info-row">
                <strong>Début du bail:</strong>
                <span>{{tenant.leaseStart | date}}</span>
              </div>
              <div class="info-row">
                <strong>Fin du bail:</strong>
                <span>{{tenant.leaseEnd | date}}</span>
              </div>
              <div class="info-row">
                <strong>Statut de paiement:</strong>
                <span class="payment-status" [class.paid]="tenant.paymentStatus === 'Paid'" [class.pending]="tenant.paymentStatus === 'Pending'">
                  {{tenant.paymentStatus}}
                </span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </ng-container>
    </div>
  `,
  styles: [`
    .tenant-detail-container {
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

    .tenant-info {
      display: grid;
      gap: 15px;
    }

    .info-row {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: 10px;
      align-items: center;
    }

    .payment-status {
      padding: 4px 8px;
      border-radius: 4px;
      font-weight: 500;
    }

    .payment-status.paid {
      background-color: #e8f5e8;
      color: #2e7d32;
    }

    .payment-status.pending {
      background-color: #fff3e0;
      color: #f57c00;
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
export class TenantDetailComponent implements OnInit {
  tenant$: Observable<Tenant | null>;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.tenant$ = this.store.select(TenantsSelectors.selectSelectedTenant) as Observable<Tenant | null>;
    this.loading$ = this.store.select(TenantsSelectors.selectTenantsLoading);
    this.error$ = this.store.select(TenantsSelectors.selectError);
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const tenantId = Number(params.get('id'));
      if (tenantId) {
        this.store.dispatch(TenantsActions.loadTenant({ tenantId }));
      }
    });
  }

  deleteTenant() {
    const tenantId = Number(this.route.snapshot.paramMap.get('id'));
    if (tenantId && confirm('Êtes-vous sûr de vouloir supprimer ce locataire ?')) {
      this.store.dispatch(TenantsActions.deleteTenant({ tenantId }));
      this.router.navigate(['/tenants']);
    }
  }
}