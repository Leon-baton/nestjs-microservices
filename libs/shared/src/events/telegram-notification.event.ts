import { BaseRmqEvent } from './base.events';

export const SEND_TELEGRAM_NOTIFICATION_EVENT = 'notification.send.telegram';

export interface ITelegramNotificationPayload {
    recipientId: string;
    message: string;
}

export class TelegramNotificationEvent extends BaseRmqEvent<ITelegramNotificationPayload> {
    constructor(public readonly payload: ITelegramNotificationPayload) {
        super(SEND_TELEGRAM_NOTIFICATION_EVENT, payload);
    }
}
