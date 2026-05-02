import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiTags } from '@nestjs/swagger';
import { SendTelegramCommand } from './commands/send-telegram.command';
import { SendTelegramDto } from './dtos/send-telegram.dto';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationController {
    constructor(private readonly commandBus: CommandBus) {}

    @Post('telegram')
    async sendTelegram(@Body() body: SendTelegramDto) {
        return this.commandBus.execute(new SendTelegramCommand(body));
    }
}
