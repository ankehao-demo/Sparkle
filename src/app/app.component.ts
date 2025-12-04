import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar class="sparkle-toolbar">
      <span class="logo">Sparkle</span>
      <nav class="nav-links">
        <a mat-button routerLink="/users" routerLinkActive="active">
          <mat-icon>people</mat-icon>
          Users List
        </a>
        <a mat-button routerLink="/clients" routerLinkActive="active">
          <mat-icon>business</mat-icon>
          Clients List
        </a>
      </nav>
    </mat-toolbar>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .sparkle-toolbar {
      background: linear-gradient(135deg, #04bb9c 0%, #02705e 100%);
      color: white;
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .logo {
      font-size: 24px;
      font-weight: 600;
      margin-right: 32px;
    }

    .nav-links {
      display: flex;
      gap: 8px;
    }

    .nav-links a {
      color: rgba(255, 255, 255, 0.9);
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.1);
      color: white;
    }

    .nav-links a.active {
      background-color: rgba(255, 255, 255, 0.2);
      color: white;
    }

    .nav-links mat-icon {
      margin-right: 4px;
    }

    main {
      min-height: calc(100vh - 64px);
      background-color: #f5f5f5;
    }
  `]
})
export class AppComponent {
  title = 'Sparkle';
}
