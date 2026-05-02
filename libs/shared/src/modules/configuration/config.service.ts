import { Injectable, Optional } from '@nestjs/common';
import * as dotenv from 'dotenv';
import * as path from 'path';

@Injectable()
export class ConfigService<T extends object = object> {
  //   private readonly config: T;

  constructor(
    //private readonly schema: assert<T>,
    @Optional() private envPath?: string,
  ) {
    const mergedEnv = this.loadEnv();
    //this.config = this.validateConfig(mergedEnv);
  }

  private loadEnv() {
    const sharedEnv =
      dotenv.config({
        path: path.join(__dirname, '../../../../.env'),
      }).parsed || {};

    const serviceEnv = this.envPath
      ? dotenv.config({ path: this.envPath }).parsed || {}
      : {};

    return { ...sharedEnv, ...serviceEnv };
  }

  /* private validateConfig(env: Record<string, unknown>): T {
    return typia.assert(this.schema, env);
  } */

  //   get<K extends keyof T>(key: K): T[K] {
  // return this.config[key];
  //   }
}
