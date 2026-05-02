import { RmqEvents } from '@app/shared';

export type TTelegramEventPayload = RmqEvents.Notification.ITelegramNotificationPayload & {
    _metadata: {
        id: string;
        ts: number;
    };
};
