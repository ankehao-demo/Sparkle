import { Routes } from '@angular/router';
import { UsersListComponent } from './components/users-list/users-list.component';
import { ClientsListComponent } from './components/clients-list/clients-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UsersListComponent },
  { path: 'clients', component: ClientsListComponent }
];
