"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contracts = exports.TestCaseContract = exports.HacttContract = void 0;
const HacttContract_1 = require("./contracts/HacttContract");
Object.defineProperty(exports, "HacttContract", { enumerable: true, get: function () { return HacttContract_1.HacttContract; } });
const TestCaseContract_1 = require("./contracts/TestCaseContract");
Object.defineProperty(exports, "TestCaseContract", { enumerable: true, get: function () { return TestCaseContract_1.TestCaseContract; } });
exports.contracts = [HacttContract_1.HacttContract, TestCaseContract_1.TestCaseContract];
