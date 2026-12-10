import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LowInventoryAlerts } from './low-inventory-alerts';

describe('LowInventoryAlerts', () => {
  let component: LowInventoryAlerts;
  let fixture: ComponentFixture<LowInventoryAlerts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LowInventoryAlerts],
    }).compileComponents();

    fixture = TestBed.createComponent(LowInventoryAlerts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
