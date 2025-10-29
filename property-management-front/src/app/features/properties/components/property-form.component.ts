import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Property } from '../../../shared/models/property.model';
import { PropertiesActions } from '../state/properties.actions';
import * as PropertiesSelectors from '../state/properties.selectors';

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="property-form-container">
      <div class="header">
        <h2>{{ isEdit ? 'Edit' : 'Créer' }} Propriété</h2>
        <button mat-raised-button [routerLink]="['/properties']">
          Retour
        </button>
      </div>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="propertyForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Addresse</mat-label>
              <input matInput formControlName="address" placeholder="Enter property address">
              <mat-error *ngIf="propertyForm.get('address')?.errors?.['required']">
                Addresse est requise
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Type de propriété</mat-label>
              <mat-select formControlName="type">
                <mat-option value="RESIDENTIAL">Résidentiel</mat-option>
                <mat-option value="COMMERCIAL">Commercial</mat-option>
              </mat-select>
              <mat-error *ngIf="propertyForm.get('type')?.errors?.['required']">
                Type de propriété est requise
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Statut</mat-label>
              <mat-select formControlName="status">
                <mat-option value="VACANT">Vacant</mat-option>
                <mat-option value="OCCUPIED">Occupé</mat-option>
              </mat-select>
              <mat-error *ngIf="propertyForm.get('status')?.errors?.['required']">
                Le statut est requis
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Date d'achat</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="purchaseDate">
              <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Prix</mat-label>
              <input matInput type="number" formControlName="price" placeholder="Enter property price">
              <span matTextSuffix>$</span>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="propertyForm.invalid || (loading$ | async)">
                <mat-icon>save</mat-icon>
                {{ isEdit ? 'Modifier' : 'Créer' }}
              </button>
              <button mat-raised-button type="button" [routerLink]="['/properties']">
                Annuler
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .property-form-container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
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
export class PropertyFormComponent implements OnInit {
  propertyForm: FormGroup;
  isEdit = false;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.propertyForm = this.fb.group({
      address: ['', Validators.required],
      type: ['', Validators.required],
      status: ['', Validators.required],
      purchaseDate: [null],
      price: [null]
    });

    this.loading$ = this.store.select(PropertiesSelectors.selectLoading);
    this.error$ = this.store.select(PropertiesSelectors.selectError);
  }

  ngOnInit() {
    const propertyId = this.route.snapshot.paramMap.get('id');
    if (propertyId) {
      this.isEdit = true;
      this.store.dispatch(PropertiesActions.loadProperty({ propertyId: Number(propertyId) }));
      
      this.store.select(PropertiesSelectors.selectSelectedProperty).subscribe(property => {
        if (property) {
          this.propertyForm.patchValue({
            address: property.address,
            type: property.type,
            status: property.status,
            purchaseDate: property.purchaseDate ? new Date(property.purchaseDate) : null,
            price: property.price
          });
        }
      });
    }
  }

  onSubmit() {
    if (this.propertyForm.valid) {
      const propertyData = this.propertyForm.value;
      
      if (this.isEdit) {
        const propertyId = Number(this.route.snapshot.paramMap.get('id'));
        this.store.dispatch(
          PropertiesActions.updateProperty({
            propertyId,
            property: propertyData
          })
        );
      } else {
        this.store.dispatch(
          PropertiesActions.createProperty({
            property: propertyData
          })
        );
      }

      this.router.navigate(['/properties']);
    }
  }
}