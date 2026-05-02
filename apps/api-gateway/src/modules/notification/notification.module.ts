import { Constants, Modules } from '@app/shared';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CommandsHandlers } from './commands';
import { NotificationController } from './notification.controller';

@Module({
    imports: [
        CqrsModule,
        Modules.Rmq.RmqModule.register({
            name: Constants.project.EServiceNames.NOTIFICATION,
        }),
        ...CommandsHandlers,
    ],
    controllers: [NotificationController],
})
export class NotificationModule {}
