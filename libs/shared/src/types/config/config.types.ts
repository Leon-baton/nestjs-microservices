import { EEnvironmentType } from './config.enum';

export type TEnvironmentType = keyof typeof EEnvironmentType;

export interface ISharedConfig {
    rmqUrl: string;
    nodeEnv: TEnvironmentType;
    port: number;
    sidePort: number;
}
