import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule],
  template: `
    <div class="home-wrap">
      <mat-card class="home-card">
        <h3>Sélectionnez une section pour continuer</h3>
        <div class="home-actions">
          <button mat-raised-button color="primary" routerLink="/properties">Propriétés</button>
          <button mat-raised-button color="accent" routerLink="/tenants">Locataires</button>
          <button mat-raised-button color="warn" routerLink="/maintenance">Maintenance</button>
        </div>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .home-wrap { display:flex; justify-content:center; padding:40px; }
      .home-card { width:480px; text-align:center; height:9em; }
      .home-actions { display:flex; gap:15px; justify-content:center; margin-top:20px; flex-wrap:wrap }
    `
  ]
})
export class HomeComponent {}
