import { Modules } from '@app/shared';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { NotificationModule } from './modules/telegram-notification/telegram-notification.module';

@Module({
    imports: [
        Modules.Configuration.AppConfigModule.forRoot([], 'apps/notification-service/.env.local'),
        CqrsModule,
        NotificationModule,
    ],
})
export class AppModule {}
