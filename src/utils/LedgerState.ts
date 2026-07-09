import { Context } from 'fabric-contract-api';

export class LedgerState {
    private ctx: Context;

    constructor(ctx: Context) {
        this.ctx = ctx;
    }

    async put<T>(key: string, value: T): Promise<void> {
        const data = Buffer.from(JSON.stringify(value));
        await this.ctx.stub.putState(key, data);
    }

    async get<T>(key: string): Promise<T | null> {
        const data = await this.ctx.stub.getState(key);
        if (!data || data.length === 0) {
            return null;
        }
        return JSON.parse(data.toString()) as T;
    }

    async delete(key: string): Promise<void> {
        await this.ctx.stub.deleteState(key);
    }

    async exists(key: string): Promise<boolean> {
        const data = await this.ctx.stub.getState(key);
        return !!(data && data.length > 0);
    }
}
