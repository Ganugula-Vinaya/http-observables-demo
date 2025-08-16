import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  console.log('Request:',req.url);


  return next(req).pipe(
    tap((event) => console.log('Response recevied')),
    catchError((error: HttpErrorResponse) => {
      console.error('Error occured:', error.message);
      return throwError(()=>error);
    })
  )
};
