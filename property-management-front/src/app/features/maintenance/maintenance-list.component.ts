import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { MaintenanceService } from './maintenance.service';
import * as MaintenanceSelectors from './state/maintenance.selectors';
import * as MaintenanceActions from './state/maintenance.actions';
import { Observable } from 'rxjs';
import { MaintenanceTask } from '../../shared/models/maintenance.model';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../shared/components/confirm-dialog.component';

@Component({
  selector: 'app-maintenance-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, RouterModule, DatePipe],
  templateUrl: './maintenance-list.component.html',
  styleUrls: ['./maintenance-list.component.scss'],
  providers: [MaintenanceService]
})
export class MaintenanceListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;

  dataSource = new MatTableDataSource<MaintenanceTask>([]);
  tasks$: Observable<MaintenanceTask[]>;
  displayedColumns = ['id', 'description', 'status', 'scheduledDate', 'propertyId', 'actions'];

  constructor(private store: Store, private dialog: MatDialog) {
    this.tasks$ = this.store.select(MaintenanceSelectors.selectAllMaintenance);
    this.tasks$.subscribe((list) => {
      this.dataSource.data = list || [];
      if (this.paginator) this.dataSource.paginator = this.paginator;
    });
  }

  ngOnInit(): void {
    this.load();
  }

  ngAfterViewInit(): void {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  load() {
    this.store.dispatch(MaintenanceActions.loadMaintenance());
  }

  deleteTask(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Supprimer la tâche de maintenance',
        message: 'Êtes-vous sûr de vouloir supprimer cette tâche de maintenance ?',
        confirmText: 'Supprimer',
        cancelText: 'Annuler'
      } as ConfirmDialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.store.dispatch(MaintenanceActions.deleteMaintenanceTask({ taskId: id }));
      }
    });
  }
}
