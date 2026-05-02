import { Modules } from '@app/shared';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { NotificationModule } from './modules/notification/notification.module';

@Module({
    imports: [
        Modules.Configuration.AppConfigModule.forRoot([], 'apps/api-gateway/.env.local'),
        CqrsModule,
        NotificationModule,
    ],
})
export class AppModule {}
