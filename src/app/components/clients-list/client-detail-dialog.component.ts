import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-client-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header">
        <h2>Info Client</h2>
        <button mat-icon-button class="close-btn" (click)="close()">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <div class="dialog-content">
        <div class="info-row">
          <span class="label">ID Client:</span>
          <span class="value">{{ data.id }}</span>
        </div>

        <div class="info-row">
          <span class="label">Name Client:</span>
          <span class="value">{{ data.name }}</span>
        </div>

        <div class="info-row">
          <span class="label">Address Client:</span>
          <span class="value">{{ data.address }}</span>
        </div>

        <div class="info-row">
          <span class="label">Email Client:</span>
          <span class="value">{{ data.email }}</span>
        </div>

        <div class="info-row">
          <span class="label">Phone Client:</span>
          <span class="value">{{ data.phone }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dialog-container {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      min-width: 400px;
    }

    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 24px 16px;
      border-bottom: 1px solid #e0e0e0;
    }

    .dialog-header h2 {
      margin: 0;
      font-size: 36px;
      font-weight: 700;
      color: #04bb9c;
      font-family: 'Georgia', 'Garamond', serif;
    }

    .close-btn {
      border: 2px solid #04bb9c;
      border-radius: 4px;
      color: #04bb9c;
      transition: all 0.2s;
    }

    .close-btn:hover {
      background-color: #04bb9c;
      color: white;
    }

    .dialog-content {
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .info-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .label {
      font-size: 18px;
      font-weight: 700;
      color: #04bb9c;
      font-family: 'Georgia', 'Garamond', serif;
    }

    .value {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      font-family: 'Georgia', 'Garamond', serif;
      padding-left: 8px;
    }
  `]
})
export class ClientDetailDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ClientDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Client
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}
