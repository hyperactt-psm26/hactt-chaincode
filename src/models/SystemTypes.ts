export interface PingResult {
    system: string;
    status: string;
    timestamp: string;
}

export interface TestCaseStep {
    stepOrder: number;
    action: string;
    expectedResult: string | null;
    testData: string | null;
}

export interface TestCaseOwner {
    id: string;
    name: string;
    email: string;
}

export interface TestCaseReference {
    id: string;
    name?: string;
    title?: string;
}

export interface TestCase {
    // Ledger key
    testId: string;           // = testCaseKey from Spring (e.g. TC-0042)

    // Core fields
    title: string;
    description: string;
    status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED';
    timestamp: string;        // blockchain tx timestamp (set by chaincode)

    // Spring/Kafka sourced fields (optional for HTTP-API created records)
    springId?: string;
    version?: number;
    precondition?: string | null;
    state?: string;
    testCaseType?: string;
    format?: 'STEP' | 'BDD' | 'SIMPLE';
    priority?: string;
    steps?: TestCaseStep[];
    expectedResult?: string | null;
    project?: TestCaseReference | null;
    testPlan?: TestCaseReference | null;
    testSuite?: TestCaseReference | null;
    owners?: TestCaseOwner[];
    approvedByOwnerIds?: string[];
    tags?: string[];
    createdAt?: string;
    updatedAt?: string;

    // Legacy field kept for records created via HTTP API
    author?: string;
}

export interface TestCaseHistoryEntry {
    txId: string;
    timestamp: string;
    isDelete: boolean;
    value: TestCase | null;
}

export interface MerkleAnchor {
    logId: string;
    merkleRoot: string;
    timestamp: string;
    txId: string;
}
