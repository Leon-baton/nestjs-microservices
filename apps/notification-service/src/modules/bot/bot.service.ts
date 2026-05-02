import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramBotService {
    private readonly logger = new Logger(TelegramBotService.name);
    private readonly botToken: string;

    constructor(private readonly configService: ConfigService) {
        this.botToken = this.configService.getOrThrow<string>('TELEGRAM_BOT_TOKEN');
    }

    async sendMessage(chatId: string, text: string): Promise<void> {
        const url = `https://api.telegram.org/bot${this.botToken}/sendMessage`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(`Telegram API Error: ${JSON.stringify(data)}`);
            }
        } catch (error) {
            this.logger.error(`Failed to send message to ${chatId}: ${error.message}`);
            throw error;
        }
    }
}
