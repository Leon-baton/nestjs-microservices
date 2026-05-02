import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TelegramModule } from '../bot/bot.module';
import { CommandsHandlers } from './commands';
import { NotificationController } from './telegram-notification.controller';

@Module({
    imports: [CqrsModule, TelegramModule],
    controllers: [NotificationController],
    providers: [...CommandsHandlers],
})
export class NotificationModule {}
