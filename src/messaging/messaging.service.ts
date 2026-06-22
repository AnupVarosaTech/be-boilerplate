import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MessagingService {
  constructor(
    @Inject('RABBITMQ_CLIENT') private readonly client: ClientProxy,
  ) {}

  /**
   * Fire-and-forget: publishes an event, no response expected.
   */
  emit<T>(pattern: string, data: T): void {
    this.client.emit(pattern, data);
  }

  /**
   * RPC-style: publishes a message and waits for a response.
   */
  async send<T, R>(pattern: string, data: T): Promise<R> {
    return firstValueFrom(this.client.send<R, T>(pattern, data));
  }
}
