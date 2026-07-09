"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerState = void 0;
class LedgerState {
    ctx;
    constructor(ctx) {
        this.ctx = ctx;
    }
    async put(key, value) {
        const data = Buffer.from(JSON.stringify(value));
        await this.ctx.stub.putState(key, data);
    }
    async get(key) {
        const data = await this.ctx.stub.getState(key);
        if (!data || data.length === 0) {
            return null;
        }
        return JSON.parse(data.toString());
    }
    async delete(key) {
        await this.ctx.stub.deleteState(key);
    }
    async exists(key) {
        const data = await this.ctx.stub.getState(key);
        return !!(data && data.length > 0);
    }
}
exports.LedgerState = LedgerState;
