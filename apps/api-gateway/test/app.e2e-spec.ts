import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('NotificationController (e2e)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(
            new ValidationPipe({
                transform: true,
                whitelist: true,
            }),
        );
        await app.init();
    });

    it('/notifications/telegram (POST) - Success', () => {
        return request(app.getHttpServer())
            .post('/notifications/telegram')
            .send({
                recipientId: '123456',
                message: 'Test message',
            })
            .expect(201)
            .expect((res) => {
                expect(res.body).toHaveProperty('success', true);
            });
    });

    it('/notifications/telegram (POST) - Validation Error', () => {
        return request(app.getHttpServer()).post('/notifications/telegram').send({ recipientId: '' }).expect(400);
    });

    afterAll(async () => {
        await app.close();
    });
});
