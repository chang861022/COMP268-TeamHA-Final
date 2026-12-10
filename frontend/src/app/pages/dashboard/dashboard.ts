import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Inventory } from '../../services/inventory';

// Displays the inventory overview for the warehouse manager.
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  // Inject the inventory service to access the backend API.
  private readonly inventoryService = inject(Inventory);

  // Stores the number of low-inventory products.
  readonly lowStockCount = signal(0);

  // Tracks the loading state of the inventory summary.
  readonly loading = signal(true);

  // Stores an error message if the API request fails.
  readonly errorMessage = signal('');

  // Load the inventory summary when the page is initialized.
  ngOnInit(): void {
    this.loadInventorySummary();
  }

  // Retrieve low-inventory products and calculate the total count.
  private loadInventorySummary(): void {

    this.loading.set(true);
    this.errorMessage.set('');

    this.inventoryService.getLowInventoryAlerts().subscribe({

      // Update the dashboard count using the API response.
      next: (data) => {
        this.lowStockCount.set(data.length);
        this.loading.set(false);
      },

      // Handle unexpected API request errors.
      error: () => {
        this.errorMessage.set(
          'Unable to load inventory summary.'
        );
        this.loading.set(false);
      }

    });
  }
}
