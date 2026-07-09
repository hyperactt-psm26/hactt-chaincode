"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PingService = void 0;
const LedgerState_1 = require("../utils/LedgerState");
class PingService {
    async ping(ctx) {
        const ledger = new LedgerState_1.LedgerState(ctx);
        const result = {
            system: 'HACTT',
            status: 'OK',
            timestamp: new Date().toISOString(),
        };
        await ledger.put('PING_RESULT', result);
        const retrieved = await ledger.get('PING_RESULT');
        return retrieved;
    }
}
exports.PingService = PingService;
