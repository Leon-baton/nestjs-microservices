import { v7 as uuidv7 } from 'uuid';

export abstract class BaseRmqEvent<T> {
    readonly id: string;
    readonly timestamp: number;

    constructor(
        public readonly pattern: string,
        public readonly payload: T,
    ) {
        this.id = uuidv7();
        this.timestamp = Date.now();
    }
}
