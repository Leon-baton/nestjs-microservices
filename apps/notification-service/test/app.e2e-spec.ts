import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('NotificationService (e2e)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    it('should be defined', () => {
        expect(app).toBeDefined();
    });

    afterAll(async () => {
        await app.close();
    });
});
