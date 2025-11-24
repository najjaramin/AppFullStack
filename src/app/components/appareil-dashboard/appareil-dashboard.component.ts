import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppareilService } from '../../services/appareil.service';
import { Appareil } from '../../models/appareil.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard">
      <h2>Gestion des appareils</h2>
      
      <div class="controls">
        <button (click)="onAllumerTout()" class="btn btn-success">
          <i [class]="'fas fa-power-off' + (isAllOn() ? ' active' : '')"></i> Tout allumer
        </button>
        <button (click)="onEteindreTout()" class="btn btn-danger">
          <i [class]="'fas fa-power-off' + (!isAllOn() ? ' active' : '')"></i> Tout éteindre
        </button>
      </div>

      <div *ngIf="appareils.length > 0" class="appareils-list">
        <div *ngFor="let appareil of appareils" class="appareil-item" [class.is-on]="appareil.status === 'Allumé'">
          <div class="appareil-info">
            <span class="appareil-name">{{ appareil.name }}</span>
            <span class="appareil-status" [class.on]="appareil.status === 'Allumé'" [class.off]="appareil.status === 'Eteint'">
              <i class="fas" [class.fa-toggle-on]="appareil.status === 'Allumé'" [class.fa-toggle-off]="appareil.status === 'Eteint'"></i>
              {{ appareil.status }}
            </span>
          </div>
          <div class="appareil-actions">
            <button (click)="onToggleStatus(appareil)" class="btn" [class.btn-success]="appareil.status === 'Eteint'" [class.btn-danger]="appareil.status === 'Allumé'">
              <i class="fas" [class.fa-power-off]="appareil.status === 'Eteint'" [class.fa-times]="appareil.status === 'Allumé'"></i>
              {{ appareil.status === 'Eteint' ? 'Allumer' : 'Éteindre' }}
            </button>
          </div>
        </div>
      </div>
      
      <div *ngIf="appareils.length === 0" class="no-appareils">
        Aucun appareil trouvé.
      </div>
    </div>
  `,
  styles: [`
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
    
    .dashboard {
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      max-width: 800px;
      margin: 0 auto;
    }

    .controls {
      margin: 20px 0;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .btn-success {
      background-color: #28a745;
      color: white;
    }

    .btn-danger {
      background-color: #dc3545;
      color: white;
    }

    .btn i {
      font-size: 14px;
    }

    .appareils-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .appareil-item {
      background-color: #f8f9fa;
      border-radius: 8px;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      transition: all 0.3s ease;
    }

    .appareil-item.is-on {
      background-color: #e8f5e9;
      border-left: 4px solid #28a745;
    }

    .appareil-info {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .appareil-name {
      font-weight: 600;
      color: #333;
    }

    .appareil-status {
      font-size: 0.9em;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .appareil-status.on {
      color: #28a745;
    }

    .appareil-status.off {
      color: #dc3545;
    }

    .appareil-actions {
      margin-left: 15px;
    }

    .no-appareils {
      text-align: center;
      color: #6c757d;
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 8px;
    }
  `]
})
export class AppareilDashboardComponent implements OnInit {
  appareils: Appareil[] = [];

  constructor(private appareilService: AppareilService) {}

  ngOnInit(): void {
    this.loadAppareils();
  }

  loadAppareils(): void {
    this.appareilService.getAppareils().subscribe({
      next: (listAppareils) => {
        this.appareils = listAppareils;
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des appareils:', error);
      }
    });
  }

  onToggleStatus(appareil: Appareil): void {
    const newStatus = appareil.status === 'Allumé' ? 'Eteint' : 'Allumé';
    this.appareilService.switchOne(appareil.id, newStatus).subscribe({
      next: () => {
        appareil.status = newStatus;
      },
      error: (error) => {
        console.error('Erreur lors du changement d\'état:', error);
      }
    });
  }

  onAllumerTout(): void {
    this.appareilService.switchOnAll().subscribe({
      next: () => {
        this.appareils.forEach(appareil => appareil.status = 'Allumé');
      },
      error: (error) => {
        console.error('Erreur lors de l\'allumage général:', error);
      }
    });
  }

  onEteindreTout(): void {
    this.appareilService.switchOffAll().subscribe({
      next: () => {
        this.appareils.forEach(appareil => appareil.status = 'Eteint');
      },
      error: (error) => {
        console.error('Erreur lors de l\'extinction générale:', error);
      }
    });
  }

  isAllOn(): boolean {
    return this.appareils.every(appareil => appareil.status === 'Allumé');
  }
}
