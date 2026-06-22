import {
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { GqlContextType } from '@nestjs/graphql';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Observable, tap } from 'rxjs';
import { Logger } from 'winston';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const start = Date.now();

    if (context.getType<GqlContextType>() === 'graphql') {
      return next.handle().pipe(
        tap(() =>
          this.logger.debug(
            `[GQL] ${context.getClass().name}.${context.getHandler().name} +${Date.now() - start}ms`,
          ),
        ),
      );
    }

    const req = context
      .switchToHttp()
      .getRequest<{ method: string; url: string }>();
    return next.handle().pipe(
      tap(() =>
        this.logger.http(`${req.method} ${req.url} +${Date.now() - start}ms`),
      ),
    );
  }
}
