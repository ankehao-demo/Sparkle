import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { DataService } from '../../services/data.service';
import { Client } from '../../models/client.model';
import { ClientDetailDialogComponent } from './client-detail-dialog.component';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatMenuModule,
    MatDialogModule,
    MatDividerModule
  ],
  template: `
    <div class="container">
      <div class="sparkle-header">
        <div class="header-content">
          <mat-icon class="header-icon">business</mat-icon>
          <h1>Clients List</h1>
        </div>
      </div>

      <div class="content-wrapper">
        <div class="top-section">
          <mat-card class="sparkle-count-panel">
            <mat-icon class="count-icon">person_outline</mat-icon>
            <div class="count-info">
              <span class="count-label">Total Clients</span>
              <span class="count">{{ dataSource.filteredData.length }}</span>
            </div>
          </mat-card>

          <div class="sparkle-search-panel">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search By ID</mat-label>
              <mat-icon matPrefix>search</mat-icon>
              <input matInput [(ngModel)]="searchTerm" placeholder="Enter ID to search">
            </mat-form-field>
            <button mat-raised-button class="sparkle-btn-primary" (click)="applyFilter()">
              Search
            </button>
          </div>
        </div>

        <mat-card class="table-card">
          <table mat-table [dataSource]="dataSource" matSort class="clients-table">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
              <td mat-cell *matCellDef="let client">{{ client.id }}</td>
            </ng-container>

            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Name Client</th>
              <td mat-cell *matCellDef="let client">{{ client.name }}</td>
            </ng-container>

            <ng-container matColumnDef="address">
              <th mat-header-cell *matHeaderCellDef>Address</th>
              <td mat-cell *matCellDef="let client">{{ client.address }}</td>
            </ng-container>

            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let client">{{ client.email }}</td>
            </ng-container>

            <ng-container matColumnDef="phone">
              <th mat-header-cell *matHeaderCellDef>Phone</th>
              <td mat-cell *matCellDef="let client">{{ client.phone }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let client">
                <button mat-icon-button [matMenuTriggerFor]="menu" (click)="selectClient(client)">
                  <mat-icon>more_vert</mat-icon>
                </button>
                <mat-menu #menu="matMenu" class="sparkle-menu">
                  <div class="menu-section-label">Operation Section</div>
                  <mat-divider></mat-divider>
                  <button mat-menu-item (click)="removeClient(client)">
                    <mat-icon color="warn">delete</mat-icon>
                    <span>Remove Client</span>
                  </button>
                  <mat-divider></mat-divider>
                  <div class="menu-section-label">View Ordered Information Client</div>
                  <button mat-menu-item (click)="showClientDetails(client)">
                    <mat-icon>info</mat-icon>
                    <span>Show All Information Client</span>
                  </button>
                </mat-menu>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"
                [class.highlighted-row]="highlightedClient === row.id"
                (contextmenu)="onRightClick($event, row)">
            </tr>
          </table>
        </mat-card>
      </div>
    </div>

    <div class="context-menu" 
         [style.display]="contextMenuVisible ? 'block' : 'none'"
         [style.left.px]="contextMenuX"
         [style.top.px]="contextMenuY">
      <div class="context-menu-content">
        <div class="menu-section-label">Operation Section</div>
        <div class="context-menu-divider"></div>
        <button class="context-menu-item" (click)="removeClient(selectedClient!)">
          <mat-icon color="warn">delete</mat-icon>
          <span>Remove Client</span>
        </button>
        <div class="context-menu-divider"></div>
        <div class="menu-section-label">View Ordered Information Client</div>
        <button class="context-menu-item" (click)="showClientDetails(selectedClient!)">
          <mat-icon>info</mat-icon>
          <span>Show All Information Client</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .sparkle-header {
      background: linear-gradient(135deg, #04bb9c 0%, #02705e 100%);
      color: white;
      padding: 20px 32px;
      border-radius: 16px;
      margin-bottom: 24px;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .header-icon {
      font-size: 36px;
      width: 36px;
      height: 36px;
    }

    .sparkle-header h1 {
      margin: 0;
      font-size: 32px;
      font-weight: 600;
    }

    .content-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .top-section {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 24px;
    }

    .sparkle-count-panel {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px 24px;
      border-top: 4px solid #04bb9c;
      border-radius: 12px;
      min-width: 180px;
    }

    .count-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #04bb9c;
    }

    .count-info {
      display: flex;
      flex-direction: column;
    }

    .count-label {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
    }

    .count {
      font-size: 28px;
      font-weight: 600;
      color: #04bb9c;
    }

    .sparkle-search-panel {
      display: flex;
      gap: 16px;
      align-items: flex-start;
    }

    .search-field {
      min-width: 320px;
    }

    .sparkle-btn-primary {
      background-color: #04bb9c !important;
      color: white !important;
      border-radius: 10px !important;
      height: 56px;
      padding: 0 24px !important;
      font-weight: 500;
    }

    .sparkle-btn-primary:hover {
      background-color: #02705e !important;
    }

    .table-card {
      border-radius: 12px;
      overflow: hidden;
      padding: 0;
    }

    .clients-table {
      width: 100%;
    }

    .mat-mdc-header-cell {
      font-weight: 600 !important;
      color: #04bb9c !important;
      font-size: 14px !important;
      background-color: #f8f9fa;
    }

    .mat-mdc-cell {
      font-size: 14px;
      padding: 16px !important;
    }

    .mat-mdc-row:hover {
      background-color: rgba(4, 187, 156, 0.05);
    }

    .highlighted-row {
      background-color: #fff9c4 !important;
    }

    .menu-section-label {
      padding: 8px 16px;
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
      font-weight: 500;
    }

    .context-menu {
      position: fixed;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      min-width: 250px;
      overflow: hidden;
    }

    .context-menu-content {
      padding: 8px 0;
    }

    .context-menu-divider {
      height: 1px;
      background-color: #e0e0e0;
      margin: 4px 0;
    }

    .context-menu-item {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: none;
      cursor: pointer;
      font-size: 14px;
      text-align: left;
      transition: background-color 0.2s;
    }

    .context-menu-item:hover {
      background-color: rgba(102, 230, 210, 0.2);
    }

    .context-menu-item mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
  `]
})
export class ClientsListComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'name', 'address', 'email', 'phone', 'actions'];
  dataSource = new MatTableDataSource<Client>([]);
  searchTerm = '';
  highlightedClient: string | null = null;
  selectedClient: Client | null = null;

  contextMenuVisible = false;
  contextMenuX = 0;
  contextMenuY = 0;

  constructor(
    private dataService: DataService,
    private dialog: MatDialog
  ) {
    document.addEventListener('click', () => {
      this.contextMenuVisible = false;
    });
  }

  ngOnInit(): void {
    this.loadClients();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  loadClients(): void {
    this.dataService.getClients().subscribe(clients => {
      this.dataSource.data = clients;
    });
  }

  selectClient(client: Client): void {
    this.selectedClient = client;
  }

  applyFilter(): void {
    const filterValue = this.searchTerm.trim();
    
    if (!filterValue) {
      this.highlightedClient = null;
      return;
    }

    const foundClient = this.dataSource.data.find(
      client => client.id === filterValue
    );

    if (foundClient) {
      this.highlightedClient = foundClient.id;
      this.searchTerm = '';
    } else {
      this.highlightedClient = null;
      alert(`This ID ${this.searchTerm} Not Found. Go to the Section Client add this ID in the DB OR The Box Is Empty`);
      this.searchTerm = '';
    }
  }

  onRightClick(event: MouseEvent, client: Client): void {
    event.preventDefault();
    this.selectedClient = client;
    this.contextMenuX = event.clientX;
    this.contextMenuY = event.clientY;
    this.contextMenuVisible = true;
  }

  showClientDetails(client: Client): void {
    this.contextMenuVisible = false;
    this.dialog.open(ClientDetailDialogComponent, {
      width: '500px',
      data: client,
      panelClass: 'sparkle-dialog'
    });
  }

  removeClient(client: Client): void {
    this.contextMenuVisible = false;
    if (confirm(`Are You Sure To Be Remove This Client ID [${client.id}]`)) {
      this.dataService.removeClient(client.id).subscribe(success => {
        if (success) {
          this.loadClients();
          alert('Done Remove Client');
        }
      });
    }
  }
}
