const assert = require('assert');
const fs = require('fs');
const { extractRca } = require('../scripts/extract-rca');

const r1 = extractRca(fs.readFileSync('tests/sample-failure.log', 'utf8'));
assert.strictEqual(r1.category, 'TERRAFORM_STATE_LOCK');
const r2 = extractRca('AADSTS7000222: The provided client secret keys are expired.');
assert.strictEqual(r2.category, 'AZURE_AUTH_EXPIRED');
console.log('[PASS] Pipeline RCA classifier verified.');
