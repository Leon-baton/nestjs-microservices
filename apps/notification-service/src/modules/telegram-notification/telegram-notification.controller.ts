import { RmqEvents } from '@app/shared';
import { Controller, Logger } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { ProcessTelegramCommand } from './commands/process-telegram.command';
import type { TTelegramEventPayload } from './types';

@Controller()
export class NotificationController {
    constructor(private readonly commandBus: CommandBus) {}

    private readonly logger = new Logger(NotificationController.name);
    private readonly processedEvents = new Set<string>();

    @EventPattern(RmqEvents.Notification.SEND_TELEGRAM_NOTIFICATION_EVENT)
    async handle(@Payload() data: TTelegramEventPayload, @Ctx() context: RmqContext) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        const eventId = data._metadata.id;

        if (this.processedEvents.has(eventId)) {
            this.logger.log(`Duplicate event skipped: ${eventId}`);
            return channel.ack(originalMsg);
        }

        try {
            await this.commandBus.execute(new ProcessTelegramCommand(data.recipientId, data.message, eventId));
            this.processedEvents.add(eventId);
            channel.ack(originalMsg);
        } catch (e) {
            const reqeue = !originalMsg.fields.redelivered;
            channel.nack(originalMsg, false, reqeue);
        }
    }
}
