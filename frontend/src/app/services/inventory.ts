import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Defines the data structure returned by the backend API.
export interface LowInventoryAlert {
  stockItemId: number;
  stockItemName: string;
  quantityOnHand: number;
  reorderLevel: number;
}

// Provides inventory data to Angular components.
@Injectable({
  providedIn: 'root'
})
export class Inventory {

  // Inject HttpClient to communicate with the backend API.
  private readonly http = inject(HttpClient);

  // Define the low-inventory API endpoint.
  private readonly apiUrl =
    '/api/StockItems/low-inventory-alerts';

  // Retrieve all products below their reorder thresholds.
  getLowInventoryAlerts(): Observable<LowInventoryAlert[]> {
    return this.http.get<LowInventoryAlert[]>(this.apiUrl);
  }

}
