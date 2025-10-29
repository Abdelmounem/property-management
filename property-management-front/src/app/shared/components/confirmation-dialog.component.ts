import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmationDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  icon?: string;
  color?: 'primary' | 'accent' | 'warn';
}

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="confirmation-dialog">
      <div class="dialog-header">
        <mat-icon [class]="'icon-' + data.color" *ngIf="data.icon">{{ data.icon }}</mat-icon>
        <h2 mat-dialog-title>{{ data.title }}</h2>
      </div>
      
      <mat-dialog-content class="dialog-content">
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      
      <mat-dialog-actions class="dialog-actions" align="end">
        <button mat-button (click)="onCancel()" class="cancel-button">
          {{ data.cancelText || 'Annuler' }}
        </button>
        <button 
          mat-raised-button 
          [color]="data.color || 'warn'" 
          (click)="onConfirm()" 
          class="confirm-button">
          {{ data.confirmText || 'Confirmer' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .confirmation-dialog {
      min-width: 400px;
      max-width: 500px;
    }
    
    .dialog-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    
    .dialog-header mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }
    
    .icon-warn {
      color: #f44336;
    }
    
    .icon-primary {
      color: #2196f3;
    }
    
    .icon-accent {
      color: #ff9800;
    }
    
    .dialog-content {
      margin: 0 0 24px 0;
      font-size: 16px;
      line-height: 1.5;
    }
    
    .dialog-actions {
      padding: 0;
      margin: 0;
      gap: 12px;
    }
    
    .cancel-button {
      color: #666;
    }
    
    .confirm-button {
      min-width: 100px;
    }
    
    h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
    }
  `]
})
export class ConfirmationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmationDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}