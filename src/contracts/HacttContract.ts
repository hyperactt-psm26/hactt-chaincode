import { Contract, Context, Transaction, Returns } from 'fabric-contract-api';
import { PingService } from '../services/PingService';

export class HacttContract extends Contract {
    private pingService: PingService;

    constructor() {
        super('HacttContract');
        this.pingService = new PingService();
    }

    @Transaction()
    @Returns('string')
    async ping(ctx: Context): Promise<string> {
        const result = await this.pingService.ping(ctx);
        return JSON.stringify(result);
    }
}
