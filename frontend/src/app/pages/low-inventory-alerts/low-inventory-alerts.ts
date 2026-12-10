import { Component, OnInit, inject, signal } from '@angular/core';
import { Inventory, LowInventoryAlert } from '../../services/inventory';

// Displays products below their reorder thresholds.
@Component({
  selector: 'app-low-inventory-alerts',
  imports: [],
  templateUrl: './low-inventory-alerts.html',
  styleUrl: './low-inventory-alerts.css'
})
export class LowInventoryAlerts implements OnInit {

  // Inject the inventory service to access the backend API.
  private readonly inventoryService = inject(Inventory);

  // Stores the inventory alerts returned by the API.
  readonly alerts = signal<LowInventoryAlert[]>([]);

  // Tracks the loading state of the inventory data.
  readonly loading = signal(true);

  // Stores an error message if the API request fails.
  readonly errorMessage = signal('');

  // Retrieve inventory alerts when the page is initialized.
  ngOnInit(): void {
    this.loadAlerts();
  }

  // Request low-inventory products from the backend API.
  private loadAlerts(): void {

    this.loading.set(true);
    this.errorMessage.set('');

    this.inventoryService.getLowInventoryAlerts().subscribe({

      // Store the returned products when the request succeeds.
      next: (data) => {
        this.alerts.set(data);
        this.loading.set(false);
      },

      // Display an error message when the request fails.
      error: () => {
        this.alerts.set([]);
        this.errorMessage.set(
          'Unable to load inventory alerts. Please try again later.'
        );
        this.loading.set(false);
      }

    });
  }
}
