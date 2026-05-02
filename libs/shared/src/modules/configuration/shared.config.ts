import { registerAs } from '@nestjs/config';
import { config } from 'dotenv';
import { join } from 'node:path';
import * as process from 'node:process';
import { ISharedConfig, TEnvironmentType } from '../../types/config';
import { SHARED_CONFIG_NAME } from '../../types/config/config.constants';

config({ path: join(process.cwd(), 'libs', 'shared', '.env.local') });

export function getNodeEnv(): TEnvironmentType {
    const env = process.env.NODE_ENV;

    if (env === 'production') {
        return 'Production';
    } else if (env === 'local') {
        return 'Local';
    } else {
        return 'Development';
    }
}

export function getSharedConfig(): ISharedConfig {
    return {
        rmqUrl: process.env.RABBITMQ_URL || 'amqp://localhost:5672',
        nodeEnv: getNodeEnv(),
        port: Number(process.env.PORT || '3000'),
        sidePort: Number(process.env.SIDE_PORT || '3000'),
    };
}

export const sharedConfig = registerAs<ISharedConfig>(SHARED_CONFIG_NAME, () => {
    return getSharedConfig();
});
