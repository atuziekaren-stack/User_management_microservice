"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSixDigitToken = void 0;
const crypto_1 = __importDefault(require("crypto"));
/**
 * Generates a random 6-character alphanumeric token using node crypto.
 */
const generateSixDigitToken = () => {
    // 3 bytes = exactly 6 hex characters!
    return crypto_1.default.randomBytes(3).toString('hex').toUpperCase();
};
exports.generateSixDigitToken = generateSixDigitToken;
//# sourceMappingURL=token.helper.js.map