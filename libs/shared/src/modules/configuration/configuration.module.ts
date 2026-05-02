import { DynamicModule } from '@nestjs/common';
import { ConfigFactory, ConfigModule as NestConfigModule } from '@nestjs/config';
import { sharedConfig } from './shared.config';

export class AppConfigModule {
    static forRoot(configs: ConfigFactory[] | Promise<ConfigFactory>[], envFilePath?: string): DynamicModule {
        return {
            module: AppConfigModule,
            imports: [
                NestConfigModule.forRoot({
                    isGlobal: true,
                    envFilePath: envFilePath || '.env',
                    load: [sharedConfig, ...configs],
                }),
            ],
            exports: [NestConfigModule],
        };
    }
}
