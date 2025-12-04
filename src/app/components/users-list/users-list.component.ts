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
import { DataService } from '../../services/data.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-users-list',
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
    MatSortModule
  ],
  template: `
    <div class="container">
      <div class="sparkle-header">
        <div class="header-content">
          <mat-icon class="header-icon">people</mat-icon>
          <h1>Users List</h1>
        </div>
      </div>

      <div class="content-wrapper">
        <div class="top-section">
          <mat-card class="sparkle-count-panel">
            <mat-icon class="count-icon">person</mat-icon>
            <div class="count-info">
              <span class="count-label">Total Users</span>
              <span class="count">{{ dataSource.filteredData.length }}</span>
            </div>
          </mat-card>

          <div class="sparkle-search-panel">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search By Username</mat-label>
              <mat-icon matPrefix>search</mat-icon>
              <input matInput [(ngModel)]="searchTerm" placeholder="Enter username to search">
            </mat-form-field>
            <button mat-raised-button class="sparkle-btn-primary" (click)="applyFilter()">
              Search
            </button>
          </div>
        </div>

        <mat-card class="table-card">
          <table mat-table [dataSource]="dataSource" matSort class="users-table">
            <ng-container matColumnDef="username">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Username</th>
              <td mat-cell *matCellDef="let user">{{ user.username }}</td>
            </ng-container>

            <ng-container matColumnDef="password">
              <th mat-header-cell *matHeaderCellDef>Password</th>
              <td mat-cell *matCellDef="let user">{{ user.password }}</td>
            </ng-container>

            <ng-container matColumnDef="permission">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Permissions User</th>
              <td mat-cell *matCellDef="let user">{{ user.permission }}</td>
            </ng-container>

            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status Account</th>
              <td mat-cell *matCellDef="let user">
                <span [class]="getStatusClass(user)">
                  {{ getStatus(user) }}
                </span>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"
                [class.admin-row]="row.username === 'Admin'"
                [class.highlighted-row]="highlightedUser === row.username">
            </tr>
          </table>
        </mat-card>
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

    .users-table {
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

    .admin-row {
      background-color: #ffebee !important;
    }

    .admin-row td {
      color: #c62828 !important;
      font-weight: 500;
    }

    .highlighted-row {
      background-color: #fff9c4 !important;
    }

    .locked-status {
      color: #f44336;
      font-weight: 500;
    }

    .unlocked-status {
      color: #4caf50;
      font-weight: 500;
    }
  `]
})
export class UsersListComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['username', 'password', 'permission', 'status'];
  dataSource = new MatTableDataSource<User>([]);
  searchTerm = '';
  highlightedUser: string | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getUsers().subscribe(users => {
      this.dataSource.data = users;
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  getStatus(user: User): string {
    return user.numberAttempt > 0 ? 'UnLock Account' : 'Lock Account';
  }

  getStatusClass(user: User): string {
    return user.numberAttempt > 0 ? 'unlocked-status' : 'locked-status';
  }

  applyFilter(): void {
    const filterValue = this.searchTerm.trim().toLowerCase();
    
    if (!filterValue) {
      this.highlightedUser = null;
      this.dataSource.filter = '';
      return;
    }

    const foundUser = this.dataSource.data.find(
      user => user.username.toLowerCase() === filterValue
    );

    if (foundUser) {
      this.highlightedUser = foundUser.username;
      this.dataSource.filter = '';
    } else {
      this.highlightedUser = null;
      alert(`This Username [${this.searchTerm}] Not Found In Sparkle System. Try entering again.`);
      this.searchTerm = '';
    }
  }
}
