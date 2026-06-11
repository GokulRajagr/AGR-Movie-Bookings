import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { Booking } from './booking/booking';

import { authGuard } from './auth';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'booking',
    component: Booking,
    canActivate: [authGuard]
  },

  {
    path: 'history',
    loadComponent: () =>
      import('./history/history').then(m => m.History),
    canActivate: [authGuard]
  }

];