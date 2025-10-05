"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sha256_1 = __importDefault(require("crypto-js/sha256"));
const enc_hex_1 = __importDefault(require("crypto-js/enc-hex"));
function checkhash(target) {
    let input = 0;
    while (true) {
        const hash = (0, sha256_1.default)(input.toString()).toString(enc_hex_1.default);
        if (hash.startsWith(target)) {
            console.log(`Found input: ${input}, Hash: ${hash}`);
            break;
        }
        input++;
    }
}
checkhash("00000");
