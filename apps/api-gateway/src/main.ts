import { Setup } from '@app/shared';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const logger = new Logger('API-GATEWAY');

    const app = await NestFactory.create(AppModule, {
        logger: ['error', 'warn', 'log'],
    });

    const configService = app.get(ConfigService);
    const PORT = configService.getOrThrow<number>('PORT');

    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

    Setup.setupSwagger(app, {
        swaggerPath: 'api/docs',
        login: 'admin',
        password: 'admin',
        title: 'Gateway',
        version: '1.0.0',
    });

    await app.listen(PORT);
    logger.log(`API Gateway port: ${PORT}`);

    const url = await app.getUrl();
    logger.log(`Swagger: ${url}/api/docs`);
}

bootstrap();
