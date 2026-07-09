export interface PingResult {
    system: string;
    status: string;
    timestamp: string;
}
export interface TestCase {
    testId: string;
    title: string;
    description: string;
    status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED';
    author: string;
    timestamp: string;
}
//# sourceMappingURL=SystemTypes.d.ts.map