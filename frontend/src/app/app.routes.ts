import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { LowInventoryAlerts } from './pages/low-inventory-alerts/low-inventory-alerts';

// Define the navigation routes for the application.
export const routes: Routes = [
  {
    // Display the Inventory Dashboard as the default home page.
    path: '',
    component: Dashboard
  },
  {
    // Display products whose stock levels are below
    // their reorder thresholds.
    path: 'low-inventory-alerts',
    component: LowInventoryAlerts
  },
  {
    // Redirect unknown URLs to the Inventory Dashboard.
    path: '**',
    redirectTo: ''
  }
];
