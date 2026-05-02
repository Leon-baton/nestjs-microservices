import { Injectable, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, retry, timeout, timer } from 'rxjs';
import { BaseRmqEvent } from '../../events/base.events';

@Injectable()
export class RmqService {
    private readonly logger = new Logger(RmqService.name);

    async sendEvent<T>(client: ClientProxy, event: BaseRmqEvent<T>) {
        try {
            return await firstValueFrom(
                client.emit(event.pattern, { ...event.payload, _metadata: { id: event.id, ts: event.timestamp } }).pipe(
                    timeout(5000),
                    retry({
                        count: 3,
                        delay: (error, retryCount) => {
                            this.logger.warn(`Retry attempt #${retryCount} for event ${event.id}`);
                            return timer(retryCount * 1000);
                        },
                    }),
                ),
            );
        } catch (err) {
            if (err instanceof Error) {
                this.logger.error(`Failed to dispatch event ${event.pattern} [${event.id}]: ${err.message}`);
            } else {
                this.logger.error(`Failed to dispatch event ${event.pattern} [${event.id}]: ${JSON.stringify(err)}`);
            }
            throw err;
        }
    }
}
