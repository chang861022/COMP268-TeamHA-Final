import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

// Configure application-wide providers.
export const appConfig: ApplicationConfig = {
  providers: [
    // Handle global browser errors.
    provideBrowserGlobalErrorListeners(),

    // Enable navigation between application pages.
    provideRouter(routes),

    // Enable HTTP requests to the backend Web API.
    provideHttpClient()
  ]
};
