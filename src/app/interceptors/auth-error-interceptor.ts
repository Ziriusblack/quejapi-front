import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth-service';

/**
 * Si la API responde 401 a alguien que tenía sesión (token vencido o inválido),
 * se cierra la sesión local y se envía al login.
 * Las rutas de /auth se excluyen: ahí un 401 significa "credenciales incorrectas"
 * y lo maneja el propio formulario.
 */
export const authErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const isOurApi = req.url.startsWith(environment.apiUrl);
      const isAuthEndpoint = req.url.startsWith(environment.apiUrl + '/auth/');

      if (error.status === 401 && isOurApi && !isAuthEndpoint && authService.getToken()) {
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
