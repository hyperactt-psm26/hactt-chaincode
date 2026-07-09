import { Contract, Context } from 'fabric-contract-api';
export declare class TestCaseContract extends Contract {
    private testCaseService;
    constructor();
    createTestCase(ctx: Context, testCaseJson: string): Promise<string>;
    getTestCase(ctx: Context, testId: string): Promise<string>;
    updateTestCase(ctx: Context, testId: string, updatesJson: string): Promise<string>;
    deleteTestCase(ctx: Context, testId: string): Promise<void>;
}
//# sourceMappingURL=TestCaseContract.d.ts.map