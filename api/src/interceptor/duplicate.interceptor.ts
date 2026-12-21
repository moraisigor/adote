// TODO: need review

import {
  ConflictException,
  Injectable,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor
} from '@nestjs/common'

import { mongo } from 'mongoose'
import { catchError, throwError, type Observable } from 'rxjs'

const DUPLICATE_KEY = 11000

@Injectable()
export class DuplicateInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      catchError((error: unknown) => {
        if (error instanceof mongo.MongoServerError && error.code === DUPLICATE_KEY) {
          return throwError(() => new ConflictException())
        }

        return throwError(() => error)
      })
    )
  }
}
