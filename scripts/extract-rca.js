#!/usr/bin/env node
const fs = require('fs');

const SIGNATURES = [
  { category: 'TERRAFORM_STATE_LOCK', pattern: /Error acquiring the state lock/i, remediation: 'Verify no active run is holding the lock, then run state unlock automation.' },
  { category: 'AZURE_AUTH_EXPIRED', pattern: /AADSTS7000222|client secret.*expired|AuthorizationFailed/i, remediation: 'Rotate Service Principal secret or switch Service Connection to OIDC.' },
  { category: 'QUOTA_EXCEEDED', pattern: /QuotaExceeded|OperationNotAllowed/i, remediation: 'Request Azure vCPU quota increase or deploy to paired region.' },
  { category: 'NETWORK_TIMEOUT', pattern: /ETIMEDOUT|i\/o timeout/i, remediation: 'Check self-hosted runner egress / NSG / firewall rules.' }
];

function extractRca(logText) {
  for (const sig of SIGNATURES) {
    if (sig.pattern.test(logText)) {
      return { matched: true, category: sig.category, remediation: sig.remediation };
    }
  }
  return { matched: false, category: 'UNCLASSIFIED_FAILURE', remediation: 'Inspect full CI job step output.' };
}

if (require.main === module) {
  const file = process.argv[2] || 'tests/sample-failure.log';
  console.log(JSON.stringify(extractRca(fs.readFileSync(file, 'utf8')), null, 2));
}

module.exports = { extractRca };
