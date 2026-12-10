import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Dashboard } from './dashboard';
import {
  Inventory,
  LowInventoryAlert
} from '../../services/inventory';

describe('Dashboard', () => {

  // Controlled inventory data for isolated unit tests.
  let mockAlerts: LowInventoryAlert[];

  beforeEach(async () => {

    // Initialize an empty inventory response before each test.
    mockAlerts = [];

    // Mock the inventory service without calling the real API.
    const mockInventoryService = {
      getLowInventoryAlerts: () => of(mockAlerts)
    };

    // Configure the testing environment.
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        {
          provide: Inventory,
          useValue: mockInventoryService
        }
      ]
    }).compileComponents();

  });

  // Verify that the dashboard component can be created.
  it('should create', () => {

    const fixture = TestBed.createComponent(Dashboard);

    expect(fixture.componentInstance).toBeTruthy();

  });

  // Verify the dashboard when no low-stock products exist.
  it('should display zero low-stock products', async () => {

    const fixture = TestBed.createComponent(Dashboard);

    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.lowStockCount()).toBe(0);

  });

  // Verify the count and singular wording for one product.
  it('should display one low-stock item', async () => {

    mockAlerts = [
      {
        stockItemId: 86,
        stockItemName: 'Test product',
        quantityOnHand: 3,
        reorderLevel: 5
      }
    ];

    const fixture = TestBed.createComponent(Dashboard);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent
      ?.replace(/\s+/g, ' ');

    expect(fixture.componentInstance.lowStockCount()).toBe(1);
    expect(text).toContain('item below reorder level');

  });

  // Verify the count and plural wording for multiple products.
  it('should display two low-stock items', async () => {

    mockAlerts = [
      {
        stockItemId: 86,
        stockItemName: 'Test product 1',
        quantityOnHand: 3,
        reorderLevel: 5
      },
      {
        stockItemId: 184,
        stockItemName: 'Test product 2',
        quantityOnHand: 38,
        reorderLevel: 50
      }
    ];

    const fixture = TestBed.createComponent(Dashboard);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent
      ?.replace(/\s+/g, ' ');

    expect(fixture.componentInstance.lowStockCount()).toBe(2);
    expect(text).toContain('items below reorder level');

  });

});
