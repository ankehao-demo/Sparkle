import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../models/user.model';
import { Client } from '../models/client.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private users: User[] = [
    { username: 'Admin', password: 'admin123', permission: -1, numberAttempt: 3 },
    { username: 'john_doe', password: 'password1', permission: 15, numberAttempt: 3 },
    { username: 'jane_smith', password: 'password2', permission: 7, numberAttempt: 0 },
    { username: 'bob_wilson', password: 'password3', permission: 31, numberAttempt: 2 },
    { username: 'alice_jones', password: 'password4', permission: 3, numberAttempt: 3 },
    { username: 'charlie_brown', password: 'password5', permission: 63, numberAttempt: 1 },
    { username: 'diana_prince', password: 'password6', permission: 127, numberAttempt: 3 },
    { username: 'edward_stark', password: 'password7', permission: 255, numberAttempt: 0 }
  ];

  private clients: Client[] = [
    { id: '001', name: 'Acme Corporation', address: '123 Main Street, New York, NY 10001', email: 'contact@acme.com', phone: '555-0101' },
    { id: '002', name: 'Global Industries', address: '456 Oak Avenue, Los Angeles, CA 90001', email: 'info@global.com', phone: '555-0102' },
    { id: '003', name: 'Tech Solutions Inc', address: '789 Pine Road, San Francisco, CA 94102', email: 'support@techsol.com', phone: '555-0103' },
    { id: '004', name: 'Green Energy Co', address: '321 Elm Street, Seattle, WA 98101', email: 'hello@greenenergy.com', phone: '555-0104' },
    { id: '005', name: 'Blue Ocean Ltd', address: '654 Maple Drive, Miami, FL 33101', email: 'sales@blueocean.com', phone: '555-0105' },
    { id: '006', name: 'Mountain View LLC', address: '987 Cedar Lane, Denver, CO 80201', email: 'contact@mountainview.com', phone: '555-0106' },
    { id: '007', name: 'Sunrise Enterprises', address: '147 Birch Boulevard, Phoenix, AZ 85001', email: 'info@sunrise.com', phone: '555-0107' },
    { id: '008', name: 'Silver Star Corp', address: '258 Willow Way, Chicago, IL 60601', email: 'admin@silverstar.com', phone: '555-0108' },
    { id: '009', name: 'Diamond Services', address: '369 Spruce Street, Boston, MA 02101', email: 'service@diamond.com', phone: '555-0109' },
    { id: '010', name: 'Golden Gate Inc', address: '741 Redwood Road, Portland, OR 97201', email: 'contact@goldengate.com', phone: '555-0110' }
  ];

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

  getClients(): Observable<Client[]> {
    return of(this.clients);
  }

  removeClient(id: string): Observable<boolean> {
    const index = this.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      this.clients.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
