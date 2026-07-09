"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestCaseService = void 0;
const LedgerState_1 = require("../utils/LedgerState");
class TestCaseService {
    key(testId) {
        return `TESTCASE_${testId}`;
    }
    async create(ctx, testCase) {
        const ledger = new LedgerState_1.LedgerState(ctx);
        const key = this.key(testCase.testId);
        if (await ledger.exists(key)) {
            throw new Error(`TestCase ${testCase.testId} already exists`);
        }
        await ledger.put(key, testCase);
        return testCase;
    }
    async get(ctx, testId) {
        const ledger = new LedgerState_1.LedgerState(ctx);
        const testCase = await ledger.get(this.key(testId));
        if (!testCase) {
            throw new Error(`TestCase ${testId} does not exist`);
        }
        return testCase;
    }
    async update(ctx, testId, updates) {
        const ledger = new LedgerState_1.LedgerState(ctx);
        const key = this.key(testId);
        const existing = await ledger.get(key);
        if (!existing) {
            throw new Error(`TestCase ${testId} does not exist`);
        }
        const updated = { ...existing, ...updates, testId };
        await ledger.put(key, updated);
        return updated;
    }
    async delete(ctx, testId) {
        const ledger = new LedgerState_1.LedgerState(ctx);
        const key = this.key(testId);
        if (!(await ledger.exists(key))) {
            throw new Error(`TestCase ${testId} does not exist`);
        }
        await ledger.delete(key);
    }
}
exports.TestCaseService = TestCaseService;
