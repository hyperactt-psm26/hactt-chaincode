import { Context } from 'fabric-contract-api';
import { LedgerState } from '../utils/LedgerState';
import { PingResult } from '../models/SystemTypes';

export class PingService {
    async ping(ctx: Context): Promise<PingResult> {
        const ledger = new LedgerState(ctx);

        const ts = ctx.stub.getTxTimestamp();
        const result: PingResult = {
            system: 'HACTT',
            status: 'OK',
            timestamp: new Date(Number(ts.seconds) * 1000).toISOString(),
        };

        await ledger.put<PingResult>('PING_RESULT', result);
        return result;
    }
}
