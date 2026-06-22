import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  status: number;
  message: string;
  meta?: {
    length: number;
    prev: number | null;
    next: number | null;
  };
  data: T[] | T;
}

@Injectable()
export class ResponseTransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    const req = context
      .switchToHttp()
      .getRequest<{ query: Record<string, any>; customMessage?: string }>();
    const query: Record<string, any> = req.query;

    return next.handle().pipe(
      map((data: any): Response<T> => {
        const response = context
          .switchToHttp()
          .getResponse<{ statusCode: number }>();

        if (query.page) {
          const [datas, length]: [T[], number] = data;
          const totalPages: number = Math.ceil(length / Number(query.take));

          return {
            status: response.statusCode,
            message: req.customMessage || 'success',
            meta: {
              length,
              prev: Number(query.page) > 1 ? Number(query.page) - 1 : null,
              next:
                Number(query.page) < totalPages ? Number(query.page) + 1 : null,
            },
            data: datas,
          };
        }

        const message: string | undefined = data?.message;
        if (message) delete data.message;

        return {
          status: response.statusCode || data?.status || 200,
          message: req.customMessage || message || 'success',
          data: (data?.data !== undefined ? data.data : data) as T,
        };
      }),
    );
  }
}
