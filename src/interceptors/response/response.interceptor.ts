import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { Request, Response } from 'express';
import { Observable, catchError, map, throwError } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const res: Response = context.switchToHttp().getResponse();
    const now = Date.now();

    return next.handle().pipe(
      map((data: unknown) => {
        return {
          message: data,
          responseCode: res.statusCode,
          timeExecution: new Date(),
          duration: `${Date.now() - now} ms`,
        };
      }),

      catchError((error: any) => {
        return throwError(() => {
          const err = {
            error: error.message || 'Internal Server Error',
            errorCode: error.status || 500,
            timeExecution: new Date(),
            stack: error.stack,
            duration: `${Date.now() - now} ms`,
          };
          error.response = err;
          return error;
        });
      }),
    );
  }
}
