import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Tenant } from '../../shared/models/tenant.model';
import * as TenantsActions from './state/tenants.actions';
import * as TenantsSelectors from './state/tenants.selectors';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-tenants-form',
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
        <h2>{{ isEdit ? 'Modifier' : 'Créer' }} un locataire</h2>
        <button mat-raised-button [routerLink]="['/tenants']">
          Retour
        </button>
      </div>

      <mat-card>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Nom</mat-label>
              <input matInput formControlName="name" placeholder="Nom du locataire">
              <mat-error *ngIf="form.get('name')?.hasError('required')">Nom requis</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" placeholder="email@exemple.com">
              <mat-error *ngIf="form.get('email')?.hasError('email')">Adresse email invalide</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Téléphone</mat-label>
              <input matInput formControlName="phone" placeholder="Téléphone">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Début du bail</mat-label>
              <input matInput [matDatepicker]="ds" formControlName="leaseStart">
              <mat-datepicker-toggle matIconSuffix [for]="ds"></mat-datepicker-toggle>
              <mat-datepicker #ds></mat-datepicker>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Fin du bail</mat-label>
              <input matInput [matDatepicker]="de" formControlName="leaseEnd">
              <mat-datepicker-toggle matIconSuffix [for]="de"></mat-datepicker-toggle>
              <mat-datepicker #de></mat-datepicker>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Statut de paiement</mat-label>
              <mat-select formControlName="paymentStatus">
                <mat-option value="PAID">Payé</mat-option>
                <mat-option value="PENDING">En attente</mat-option>
                <mat-option value="OVERDUE">En retard</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Property ID</mat-label>
              <input matInput type="number" formControlName="propertyId">
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
                {{ isEdit ? 'Modifier' : 'Créer' }}
              </button>
              <button mat-stroked-button type="button" [routerLink]="['/tenants']">Annuler</button>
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

export class TenantsFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  tenantId: number | null = null;
  loading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(private fb: FormBuilder, private store: Store, private router: Router, private route: ActivatedRoute) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.email],
      phone: [''],
      leaseStart: [null],
      leaseEnd: [null],
      paymentStatus: ['PENDING'],
      propertyId: [null]
    });

    this.loading$ = this.store.select(TenantsSelectors.selectTenantsLoading);
    this.error$ = this.store.select(TenantsSelectors.selectError);
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.tenantId = Number(id);
      this.store.dispatch(TenantsActions.loadTenant({ tenantId: this.tenantId }));
      
      this.store.select(TenantsSelectors.selectSelectedTenant).subscribe(tenant => {
        if (tenant) {
          this.form.patchValue({
            name: tenant.name,
            email: tenant.email,
            phone: tenant.phone,
            leaseStart: tenant.leaseStart ? new Date(tenant.leaseStart) : null,
            leaseEnd: tenant.leaseEnd ? new Date(tenant.leaseEnd) : null,
            paymentStatus: tenant.paymentStatus,
            propertyId: tenant.propertyId
          });
        }
      });
    }
  }



  onSubmit() {
    if (this.form.valid) {
      const payload: any = { ...this.form.value };
      if (payload.leaseStart) payload.leaseStart = (payload.leaseStart as Date).toISOString().split('T')[0];
      if (payload.leaseEnd) payload.leaseEnd = (payload.leaseEnd as Date).toISOString().split('T')[0];

      if (this.isEdit && this.tenantId) {
        this.store.dispatch(TenantsActions.updateTenant({ tenantId: this.tenantId, tenant: payload }));
      } else {
        this.store.dispatch(TenantsActions.createTenant({ tenant: payload }));
      }
      
      this.router.navigate(['/tenants']);
    }
  }
}
