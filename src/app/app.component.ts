import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PremierComponent } from './premier/premier';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, PremierComponent],
  template: `
    <div class="app-container">
      <h1>Gestion des Appareils</h1>
      <nav>
        <ul class="nav-links">
          <li><a routerLink="/appareils" routerLinkActive="active">Liste des appareils</a></li>
        </ul>
      </nav>
      <div class="content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .app-container {
      padding: 20px;
      font-family: Arial, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .content {
      margin-top: 20px;
    }
    
    nav {
      background-color: #f8f9fa;
      padding: 10px 0;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    
    .nav-links {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      gap: 20px;
    }
    
    .nav-links a {
      text-decoration: none;
      color: #333;
      padding: 5px 10px;
      border-radius: 4px;
      transition: background-color 0.3s;
    }
    
    .nav-links a:hover, .nav-links a.active {
      background-color: #e9ecef;
      color: #0d6efd;
    }
  `]
})
export class AppComponent {
  title = 'appareils-app';
}
