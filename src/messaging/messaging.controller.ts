import { Controller, Logger } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class MessagingController {
  private readonly logger = new Logger(MessagingController.name);

  @EventPattern('user.created')
  handleUserCreated(@Payload() data: { id: string; email: string }) {
    this.logger.log(`user.created event received: ${data.email}`);
    // Add side effects here (send welcome email, sync to CRM, etc.)
  }

  @MessagePattern('user.get')
  handleGetUser(@Payload() data: { id: string }) {
    this.logger.log(`user.get message received for id: ${data.id}`);
    // Return data — the caller awaits this response via MessagingService.send()
    return { id: data.id };
  }
}
