import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import * as packageJson from '../../../../package.json';
import { swagger } from '../constants';
import { getSharedConfig } from '../modules/configuration';

const basicAuth = require('express-basic-auth');

interface SetupSwaggerOptions {
    swaggerPath: string;
    login: string;
    password: string;
    title?: string;
    version?: string;
}

export function setupSwagger(app: INestApplication, options: SetupSwaggerOptions): void {
    const { swaggerPath, login, password, title = packageJson.name, version = packageJson.version } = options;

    const sharedConfig = getSharedConfig();
    if (sharedConfig.nodeEnv !== 'Local') {
        app.use((req, res, next) => {
            if (req.path.includes(swaggerPath)) {
                return basicAuth({
                    challenge: true,
                    users: { [login]: password },
                })(req, res, next);
            }
            return next();
        });
    }

    const config = new DocumentBuilder()
        .setTitle(title)
        .setVersion(version)
        .addBearerAuth(swagger.DEFAULT_AUTH_CONFIG, swagger.TOKEN_KEY)
        .addBearerAuth(swagger.DEFAULT_AUTH_CONFIG, swagger.REFRESH_TOKEN_KEY)
        .build();

    const document: OpenAPIObject = SwaggerModule.createDocument(app, config);

    SwaggerModule.setup(swaggerPath, app, document, {
        swaggerOptions: {
            persistAuthorization: true,
        },
    });
}
