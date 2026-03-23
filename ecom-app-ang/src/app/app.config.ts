import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  includeBearerTokenInterceptor,
  provideKeycloak
} from 'keycloak-angular';
import { routes } from './app-routing-module';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([includeBearerTokenInterceptor]) ),
    {
      provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
      useValue: [
        {
          urlPattern: /^(http:\/\/localhost:8085)(\/.*)?$/,
          httpMethods: ['GET', 'POST', 'PUT', 'DELETE']
        },
        {
          urlPattern: /^(http:\/\/localhost:8086)(\/.*)?$/,
          httpMethods: ['GET', 'POST', 'PUT', 'DELETE']
        }
      ]
    },
    provideKeycloak({
      config: {
        url: 'http://localhost:8080',
        realm: 'ecom-app-ang',
        clientId: 'ang-test'
      },
      initOptions: {
        onLoad: 'login-required',
        checkLoginIframe: false
      }
    })
  ]
};
