import { Context } from 'fabric-contract-api';
import { LedgerState } from '../utils/LedgerState';
import { TestCase, TestCaseHistoryEntry } from '../models/SystemTypes';

export class TestCaseService {
    private key(ctx: Context, testId: string): string {
        return ctx.stub.createCompositeKey('TestCase', [testId]);
    }

    async create(ctx: Context, testCase: TestCase): Promise<TestCase> {
        const ledger = new LedgerState(ctx);
        const key = this.key(ctx, testCase.testId);

        if (await ledger.exists(key)) {
            throw new Error(`TestCase ${testCase.testId} already exists`);
        }

        await ledger.put<TestCase>(key, testCase);
        return testCase;
    }

    async get(ctx: Context, testId: string): Promise<TestCase> {
        const ledger = new LedgerState(ctx);
        const testCase = await ledger.get<TestCase>(this.key(ctx, testId));

        if (!testCase) {
            throw new Error(`TestCase ${testId} does not exist`);
        }

        return testCase;
    }

    async update(ctx: Context, testId: string, updates: Partial<Omit<TestCase, 'testId'>>): Promise<TestCase> {
        const ledger = new LedgerState(ctx);
        const key = this.key(ctx, testId);
        const existing = await ledger.get<TestCase>(key);

        if (!existing) {
            throw new Error(`TestCase ${testId} does not exist`);
        }

        const updated: TestCase = { ...existing, ...updates, testId };
        await ledger.put<TestCase>(key, updated);
        return updated;
    }

    async delete(ctx: Context, testId: string): Promise<void> {
        const ledger = new LedgerState(ctx);
        const key = this.key(ctx, testId);

        if (!(await ledger.exists(key))) {
            throw new Error(`TestCase ${testId} does not exist`);
        }

        await ledger.delete(key);
    }

    async getAll(ctx: Context): Promise<TestCase[]> {
        const results: TestCase[] = [];
        const iterator = await ctx.stub.getStateByPartialCompositeKey('TestCase', []);

        while (true) {
            const next = await iterator.next();
            if (next.done) break;
            const { value } = next.value;
            if (value && value.length > 0) {
                results.push(JSON.parse(Buffer.from(value).toString('utf8')) as TestCase);
            }
        }

        return results;
    }

    async getHistory(ctx: Context, testId: string): Promise<TestCaseHistoryEntry[]> {
        const key = this.key(ctx, testId);
        const history: TestCaseHistoryEntry[] = [];
        const iterator = await ctx.stub.getHistoryForKey(key);

        while (true) {
            const next = await iterator.next();
            if (next.done) break;
            const { txId, timestamp: ts, isDelete, value } = next.value;
            history.push({
                txId,
                timestamp: ts ? new Date(Number(ts.seconds) * 1000).toISOString() : '',
                isDelete,
                value: isDelete ? null : JSON.parse(Buffer.from(value).toString('utf8')) as TestCase,
            });
        }

        return history;
    }
}
