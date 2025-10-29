import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog.component';
import { Property } from '../../shared/models/property.model';
import { PropertiesActions } from './state/properties.actions';
import * as PropertiesSelectors from './state/properties.selectors';

@Component({
  selector: 'app-properties-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './properties-list.component.html',
  styleUrls: ['./properties-list.component.scss']
})
export class PropertiesListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;

  dataSource = new MatTableDataSource<Property>([]);
  properties$: Observable<Property[]>;
  loading$: Observable<boolean>;
  error$: Observable<any>;
  displayedColumns = ['propertyId', 'address', 'propertyType', 'status', 'purchaseDate', 'price', 'actions'];

  constructor(private store: Store, private dialog: MatDialog) {
    this.properties$ = this.store.select(PropertiesSelectors.selectAllProperties).pipe(
      map((list) => list || [])
    );
    this.properties$.subscribe((list) => {
      this.dataSource.data = list || [];
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
    this.loading$ = this.store.select(PropertiesSelectors.selectLoading);
    this.error$ = this.store.select(PropertiesSelectors.selectError);
  }

  ngOnInit() {
    this.reload();
  }

  ngAfterViewInit(): void {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  reload() {
    this.store.dispatch(PropertiesActions.loadProperties());
  }

  deleteProperty(propertyId: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Supprimer la propriété',
        message: 'Êtes-vous sûr de vouloir supprimer cette propriété ?',
        confirmText: 'Supprimer',
        cancelText: 'Annuler'
      } as ConfirmDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.store.dispatch(PropertiesActions.deleteProperty({ propertyId }));
      }
    });
  }
}
