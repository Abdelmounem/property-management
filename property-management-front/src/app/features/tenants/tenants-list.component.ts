import { Component, AfterViewInit, ViewChild, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Store } from '@ngrx/store';
import * as TenantsSelectors from './state/tenants.selectors';
import * as TenantsActions from './state/tenants.actions';
import { Observable } from 'rxjs';
import { Tenant } from '../../shared/models/tenant.model';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog.component';

@Component({
  selector: 'app-tenants-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './tenants-list.component.html',
  styleUrls: ['./tenants-list.component.scss']
})
export class TenantsListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;

  dataSource = new MatTableDataSource<Tenant>([]);
  tenants$!: Observable<Tenant[]>;
  displayedColumns = ['name', 'email', 'phone', 'leaseStart', 'leaseEnd', 'paymentStatus', 'actions'];

  constructor(private store: Store, private cdr: ChangeDetectorRef, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.load();
    this.tenants$ = this.store.select(TenantsSelectors.selectAllTenants);
    this.tenants$.subscribe((list) => {
      this.dataSource.data = list || [];
      if (this.paginator) this.dataSource.paginator = this.paginator;
      this.cdr.detectChanges();
    });
  }

  ngAfterViewInit(): void {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  load() {
    this.store.dispatch(TenantsActions.loadTenants());
  }

  deleteTenant(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Supprimer le locataire',
        message: 'Êtes-vous sûr de vouloir supprimer ce locataire ?',
        confirmText: 'Supprimer',
        cancelText: 'Annuler'
      } as ConfirmDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.store.dispatch(TenantsActions.deleteTenant({ tenantId: id }));
      }
    });
  }
}
