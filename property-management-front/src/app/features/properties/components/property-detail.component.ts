import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Property } from '../../../shared/models/property.model';
import { PropertiesActions } from '../state/properties.actions';
import * as PropertiesSelectors from '../state/properties.selectors';

@Component({
  selector: 'app-property-detail',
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
    <div class="property-detail-container">
      <div class="header">
        <h2>Détails de la propriété</h2>
        <div class="actions">
          <button mat-raised-button color="primary" [routerLink]="['edit']">
            <mat-icon>edit</mat-icon>
            Modifier
          </button>
          <button mat-raised-button [routerLink]="['/properties']">
            Retour
          </button>
        </div>
      </div>

      <ng-container *ngIf="loading$ | async">
        <mat-spinner diameter="40" class="loading-spinner"></mat-spinner>
      </ng-container>

      <ng-container *ngIf="property$ | async as property">
        <mat-card>
          <mat-card-content>
            <div class="property-info">
              <div class="info-row">
                <strong>Identifiant:</strong>
                <span>{{property.id}}</span>
              </div>
              <div class="info-row">
                <strong>Addresse:</strong>
                <span>{{property.address}}</span>
              </div>
              <div class="info-row">
                <strong>Type:</strong>
                <span>{{property.type}}</span>
              </div>
              <div class="info-row">
                <strong>Statut:</strong>
                <span>{{property.status}}</span>
              </div>
              <div class="info-row">
                <strong>Date d'achat:</strong>
                <span>{{property.purchaseDate | date}}</span>
              </div>
              <div class="info-row">
                <strong>Prix:</strong>
                <span>{{property.price | currency}}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </ng-container>
    </div>
  `,
  styles: [`
    .property-detail-container {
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

    .property-info {
      display: grid;
      gap: 15px;
    }

    .info-row {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: 10px;
      align-items: center;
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
export class PropertyDetailComponent implements OnInit {
  property$: Observable<Property | null>;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.property$ = this.store.select(PropertiesSelectors.selectSelectedProperty) as Observable<Property | null>;
    this.loading$ = this.store.select(PropertiesSelectors.selectLoading);
    this.error$ = this.store.select(PropertiesSelectors.selectError);
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const propertyId = Number(params.get('id'));
      if (propertyId) {
        this.store.dispatch(PropertiesActions.loadProperty({ propertyId }));
      }
    });
  }

  deleteProperty() {
    const propertyId = Number(this.route.snapshot.paramMap.get('id'));
    if (propertyId && confirm('Are you sure you want to delete this property?')) {
      this.store.dispatch(PropertiesActions.deleteProperty({ propertyId }));
      this.router.navigate(['/properties']);
    }
  }
}