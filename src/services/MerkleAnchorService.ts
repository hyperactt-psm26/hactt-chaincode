import { Context } from 'fabric-contract-api';
import { MerkleAnchor } from '../models/SystemTypes';
import { LedgerState } from '../utils/LedgerState';

export class MerkleAnchorService {
    private key(logId: string): string {
        return `MerkleAnchor::${logId}`;
    }

    async save(ctx: Context, logId: string, merkleRoot: string): Promise<MerkleAnchor> {
        const ledger = new LedgerState(ctx);
        const anchorKey = this.key(logId);

        //   Check if the anchor already exists in the ledger
        const existingAnchor = await ledger.get<MerkleAnchor>(anchorKey);

        if (existingAnchor) {
            //  If it exists, verify the incoming data matches the ledger data
            if (existingAnchor.merkleRoot === merkleRoot) {
                console.info(`[Fabric] Idempotent hit: logId ${logId} already anchored. Skipping write.`);
                
                // CRITICAL: Return the existing anchor. 
                // This ensures Kafka receives the ORIGINAL txId and timestamp 
                // for its callback publisher, rather than failing or overwriting.
                return existingAnchor;
            } else {
                //  Reject conflicts (tampering attempt or duplicate ID bug)
                throw new Error(`State conflict: logId ${logId} already exists with a different Merkle root.`);
            }
        }

        //  If it does not exist, proceed with normal creation
        const ts = ctx.stub.getTxTimestamp();
        const newAnchor: MerkleAnchor = {
            logId,
            merkleRoot,
            timestamp: new Date(Number(ts.seconds) * 1000).toISOString(),
            txId: ctx.stub.getTxID(),
        };

        await ledger.put<MerkleAnchor>(anchorKey, newAnchor);
        
        return newAnchor;
    }

    async get(ctx: Context, logId: string): Promise<MerkleAnchor | null> {
        const ledger = new LedgerState(ctx);
        return ledger.get<MerkleAnchor>(this.key(logId));
    }
}