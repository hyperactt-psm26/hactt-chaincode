import { Context, Contract, Returns, Transaction } from 'fabric-contract-api';
import { MerkleAnchorService } from '../services/MerkleAnchorService';

export class MerkleAnchorContract extends Contract {
    private merkleAnchorService: MerkleAnchorService;

    constructor() {
        super('MerkleAnchorContract');
        this.merkleAnchorService = new MerkleAnchorService();
    }

    @Transaction()
    @Returns('string')
    async saveMerkleRoot(ctx: Context, logId: string, merkleRoot: string): Promise<string> {
        //  Boundary Validation: Reject bad data before hitting the ledger
        if (!logId || logId.trim() === '') {
            throw new Error('Transaction failed: logId is required.');
        }
        if (!merkleRoot || merkleRoot.trim() === '') {
            throw new Error('Transaction failed: merkleRoot is required.');
        }

        // Delegate to the idempotent service
        const anchor = await this.merkleAnchorService.save(ctx, logId, merkleRoot);
        
        //  Return the JSON string (Kafka consumer will parse this to get the txId)
        return JSON.stringify(anchor);
    }

    @Transaction(false)
    @Returns('string')
    async getMerkleRoot(ctx: Context, logId: string): Promise<string> {
        if (!logId || logId.trim() === '') {
            throw new Error('Query failed: logId is required.');
        }

        const anchor = await this.merkleAnchorService.get(ctx, logId);
        
        if (!anchor) {
            throw new Error(`MerkleAnchor ${logId} does not exist`);
        }
        
        return JSON.stringify(anchor);
    }
}