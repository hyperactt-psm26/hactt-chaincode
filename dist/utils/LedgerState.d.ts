import { Context } from 'fabric-contract-api';
export declare class LedgerState {
    private ctx;
    constructor(ctx: Context);
    put<T>(key: string, value: T): Promise<void>;
    get<T>(key: string): Promise<T | null>;
    delete(key: string): Promise<void>;
    exists(key: string): Promise<boolean>;
}
//# sourceMappingURL=LedgerState.d.ts.map