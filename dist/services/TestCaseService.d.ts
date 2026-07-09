import { Context } from 'fabric-contract-api';
import { TestCase } from '../models/SystemTypes';
export declare class TestCaseService {
    private key;
    create(ctx: Context, testCase: TestCase): Promise<TestCase>;
    get(ctx: Context, testId: string): Promise<TestCase>;
    update(ctx: Context, testId: string, updates: Partial<Omit<TestCase, 'testId'>>): Promise<TestCase>;
    delete(ctx: Context, testId: string): Promise<void>;
}
//# sourceMappingURL=TestCaseService.d.ts.map