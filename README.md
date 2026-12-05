# Pipeline Failure Notifications with RCA & ServiceNow Ticketing

Classifies failed CI/CD pipeline logs into known root-cause categories (Terraform state lock, expired SPN secret, Azure quota, network timeout), attaches remediation steps, and creates an incident in **ServiceNow** (`/api/now/table/incident`).

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Run Locally
```powershell
node tests/test-rca.js
./scripts/New-ServiceNowIncident.ps1 -DryRun
```

- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
