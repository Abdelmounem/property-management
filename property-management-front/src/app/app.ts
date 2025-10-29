import { Component, signal } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, filter, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatIconModule, MatSidenavModule, MatListModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('Gestion immobilière');
  isHandset$: Observable<boolean>;
  showNavigation$: Observable<boolean>;

  constructor(breakpointObserver: BreakpointObserver, private router: Router) {
    this.isHandset$ = breakpointObserver.observe([Breakpoints.Handset, '(max-width: 959px)']).pipe(
      map((state) => state.matches)
    );

    const checkUrl = (url: string) => {
      return url.includes('/properties') || url.includes('/tenants') || url.includes('/maintenance');
    };

    this.showNavigation$ = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map((event: NavigationEnd) => checkUrl(event.urlAfterRedirects)),
      startWith(checkUrl(this.router.url))
    );
  }
}
