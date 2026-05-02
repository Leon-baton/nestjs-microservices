import { DynamicModule, Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { RmqService } from './rmq.service';

@Global()
@Module({
    providers: [RmqService],
    exports: [RmqService],
})
export class RmqModule {
    static register({ name }: { name: string }): DynamicModule {
        return {
            module: RmqModule,
            imports: [
                ClientsModule.registerAsync([
                    {
                        name,
                        useFactory: (configService: ConfigService) => ({
                            transport: Transport.RMQ,
                            options: {
                                urls: [configService.getOrThrow<string>('RABBITMQ_URL')],
                                queue: configService.get<string>(`${name}_QUEUE`),
                                queueOptions: {
                                    durable: true,
                                },
                            },
                        }),
                        inject: [ConfigService],
                    },
                ]),
            ],
            exports: [ClientsModule],
        };
    }
}
