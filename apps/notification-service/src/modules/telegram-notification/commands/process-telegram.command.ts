import { Logger } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { TelegramBotService } from '../../bot/bot.service';

export class ProcessTelegramCommand {
    constructor(
        public readonly recipientId: string,
        public readonly message: string,
        public readonly eventId: string,
    ) {}
}

@CommandHandler(ProcessTelegramCommand)
export class ProcessTelegramHandler implements ICommandHandler<ProcessTelegramCommand> {
    private readonly logger = new Logger(ProcessTelegramHandler.name);

    constructor(private readonly telegramBotService: TelegramBotService) {}

    async execute({ recipientId, message, eventId }: ProcessTelegramCommand): Promise<void> {
        this.logger.debug(`Обработка события [ID: ${eventId}]`);
        // NOTE: тут можно еще outbox паттерн сделать для того чтобы 100 проц отправилось сообщение
        await this.telegramBotService.sendMessage(recipientId, message);
        this.logger.debug(`Уведомление доставлено [ID: ${eventId}]`);
    }
}
