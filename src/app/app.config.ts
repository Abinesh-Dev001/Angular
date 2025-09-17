import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { AppSetting } from './Entity/AppSetting';
import { provideHttpClient ,withInterceptors } from '@angular/common/http';
import { handleInteceptorTsService } from './Services/interceptor/handle-inteceptor.ts.service';

//drop-down list
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),AppSetting,
    provideAnimations(),provideHttpClient(withInterceptors ([handleInteceptorTsService])),
  ]
};
