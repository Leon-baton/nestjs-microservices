import { Constants } from '@app/shared';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
    const logger = new Logger('NOTIFICATION-SERVICE');
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    const rmqUrl = configService.getOrThrow<string>('RABBITMQ_URL');
    const PORT = configService.getOrThrow<number>('PORT');

    app.connectMicroservice<MicroserviceOptions>({
        transport: Transport.RMQ,
        options: {
            urls: [rmqUrl],
            queue: Constants.project.ERmqQueues.NOTIFICATION,
            noAck: false,
            queueOptions: { durable: true },
        },
    });

    await app.startAllMicroservices();
    await app.listen(PORT);
    logger.log(`Notification Service is running on ${PORT}`);
}
bootstrap();
