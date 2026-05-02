import { Constants, Modules, RmqEvents } from '@app/shared';
import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { ClientProxy } from '@nestjs/microservices';
import { SendTelegramDto } from '../dtos/send-telegram.dto';

export class SendTelegramCommand {
    constructor(public readonly dto: SendTelegramDto) {}
}

@CommandHandler(SendTelegramCommand)
export class SendTelegramHandler implements ICommandHandler<SendTelegramCommand> {
    constructor(
        @Inject(Constants.project.EServiceNames.NOTIFICATION)
        private readonly client: ClientProxy,
        private readonly rmqService: Modules.Rmq.RmqService,
    ) {}

    async execute({ dto }: SendTelegramCommand) {
        const event = new RmqEvents.Notification.TelegramNotificationEvent(dto);
        await this.rmqService.sendEvent(this.client, event);
        return { success: true };
    }
}
