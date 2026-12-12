import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const jwtInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('jwt');

  // El token solo viaja a nuestra propia API, nunca a servicios de terceros
  // (por ejemplo el servicio de IA).
  if (token && req.url.startsWith(environment.apiUrl)) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
