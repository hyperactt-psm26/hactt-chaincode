import { Contract, Context, Transaction, Returns } from 'fabric-contract-api';
import { TestCaseService } from '../services/TestCaseService';
import { TestCase } from '../models/SystemTypes';

export class TestCaseContract extends Contract {
    private testCaseService: TestCaseService;

    constructor() {
        super('TestCaseContract');
        this.testCaseService = new TestCaseService();
    }

    @Transaction()
    @Returns('string')
    async createTestCase(ctx: Context, testCaseJson: string): Promise<string> {
        const testCase: TestCase = JSON.parse(testCaseJson);
        const ts = ctx.stub.getTxTimestamp();
        testCase.timestamp = new Date(Number(ts.seconds) * 1000).toISOString();
        const result = await this.testCaseService.create(ctx, testCase);
        return JSON.stringify({ txId: ctx.stub.getTxID(), testId: result.testId });
    }

    @Transaction(false)
    @Returns('string')
    async getTestCase(ctx: Context, testId: string): Promise<string> {
        const result = await this.testCaseService.get(ctx, testId);
        return JSON.stringify(result);
    }

    @Transaction()
    @Returns('string')
    async updateTestCase(ctx: Context, testId: string, updatesJson: string): Promise<string> {
        const updates = JSON.parse(updatesJson);
        const result = await this.testCaseService.update(ctx, testId, updates);
        return JSON.stringify({ txId: ctx.stub.getTxID(), testId: result.testId });
    }

    @Transaction()
    async deleteTestCase(ctx: Context, testId: string): Promise<void> {
        await this.testCaseService.delete(ctx, testId);
    }

    @Transaction(false)
    @Returns('string')
    async getAllTestCases(ctx: Context): Promise<string> {
        const results = await this.testCaseService.getAll(ctx);
        return JSON.stringify(results);
    }

    @Transaction(false)
    @Returns('string')
    async getTestCaseHistory(ctx: Context, testId: string): Promise<string> {
        const history = await this.testCaseService.getHistory(ctx, testId);
        return JSON.stringify(history);
    }
}
