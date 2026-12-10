import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {

  beforeEach(async () => {

    // Configure an isolated testing environment.
    await TestBed.configureTestingModule({
      imports: [App],

      // Provide router dependencies required by navigation links.
      providers: [provideRouter([])]

    }).compileComponents();

  });

  // Verify that the root application component can be created.
  it('should create the app', () => {

    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();

  });

  // Verify that the application displays the WWI branding.
  it('should render the WWI title', async () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent)
      .toContain('WWI');

  });

});
