import { Routes } from '@angular/router';
import { AuthGuard } from '../auth/auth.guard';

export const adminRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'portfolio',
    canActivate: [AuthGuard],
    loadComponent: () => import('./portfolio-management/portfolio-management.component').then(m => m.PortfolioManagementComponent)
  },
  {
    path: 'services',
    canActivate: [AuthGuard],
    loadComponent: () => import('./services-management/services-management.component').then(m => m.ServicesManagementComponent)
  },
  {
    path: 'messages',
    canActivate: [AuthGuard],
    loadComponent: () => import('./messages/messages.component').then(m => m.MessagesComponent)
  },
  {
    path: 'settings',
    canActivate: [AuthGuard],
    loadComponent: () => import('./settings/settings.component').then(m => m.SettingsComponent)
  }
];
