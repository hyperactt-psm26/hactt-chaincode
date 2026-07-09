"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestCaseContract = void 0;
const fabric_contract_api_1 = require("fabric-contract-api");
const TestCaseService_1 = require("../services/TestCaseService");
class TestCaseContract extends fabric_contract_api_1.Contract {
    testCaseService;
    constructor() {
        super('TestCaseContract');
        this.testCaseService = new TestCaseService_1.TestCaseService();
    }
    async createTestCase(ctx, testCaseJson) {
        const testCase = JSON.parse(testCaseJson);
        testCase.timestamp = new Date().toISOString();
        const result = await this.testCaseService.create(ctx, testCase);
        return JSON.stringify(result);
    }
    async getTestCase(ctx, testId) {
        const result = await this.testCaseService.get(ctx, testId);
        return JSON.stringify(result);
    }
    async updateTestCase(ctx, testId, updatesJson) {
        const updates = JSON.parse(updatesJson);
        const result = await this.testCaseService.update(ctx, testId, updates);
        return JSON.stringify(result);
    }
    async deleteTestCase(ctx, testId) {
        await this.testCaseService.delete(ctx, testId);
    }
}
exports.TestCaseContract = TestCaseContract;
__decorate([
    (0, fabric_contract_api_1.Transaction)(),
    (0, fabric_contract_api_1.Returns)('string'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fabric_contract_api_1.Context, String]),
    __metadata("design:returntype", Promise)
], TestCaseContract.prototype, "createTestCase", null);
__decorate([
    (0, fabric_contract_api_1.Transaction)(false),
    (0, fabric_contract_api_1.Returns)('string'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fabric_contract_api_1.Context, String]),
    __metadata("design:returntype", Promise)
], TestCaseContract.prototype, "getTestCase", null);
__decorate([
    (0, fabric_contract_api_1.Transaction)(),
    (0, fabric_contract_api_1.Returns)('string'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fabric_contract_api_1.Context, String, String]),
    __metadata("design:returntype", Promise)
], TestCaseContract.prototype, "updateTestCase", null);
__decorate([
    (0, fabric_contract_api_1.Transaction)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fabric_contract_api_1.Context, String]),
    __metadata("design:returntype", Promise)
], TestCaseContract.prototype, "deleteTestCase", null);
