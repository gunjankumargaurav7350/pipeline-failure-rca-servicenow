# Pipeline Failure Notifications with RCA & ServiceNow Ticketing

Classifies failed CI/CD pipeline logs into known root-cause categories (Terraform state lock, expired SPN secret, Azure quota exhaustion, network timeout), attaches remediation steps, and creates an incident in **ServiceNow** (`/api/now/table/incident`).

## Repository Layout

```text
.
├── .github/workflows/failure-rca.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── New-ServiceNowIncident.ps1
│   └── extract-rca.js
└── tests/
    ├── sample-failure.log
    └── test-rca.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **PowerShell** `7+` (or Windows PowerShell `5.1`)
- For live ticketing: ServiceNow instance URL, username, and password/API user credentials

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/pipeline-failure-rca-servicenow.git
   cd pipeline-failure-rca-servicenow
   ```

2. **Check syntax and run RCA classification tests**
   ```bash
   node --check scripts/extract-rca.js
   node tests/test-rca.js
   ```

3. **Test log classification directly against a log file**
   ```bash
   node scripts/extract-rca.js tests/sample-failure.log
   ```

4. **Simulate ServiceNow incident creation in Dry-Run mode**
   ```powershell
   ./scripts/New-ServiceNowIncident.ps1 `
     -LogFile "./tests/sample-failure.log" `
     -PipelineName "prod-terraform-apply" `
     -DryRun
   ```

5. **Configure ServiceNow credentials for Live execution**
   ```powershell
   $env:SN_INSTANCE_URL = "https://dev12345.service-now.com"
   $env:SN_USER         = "svc_cicd_bot"
   $env:SN_PASSWORD     = "<servicenow-password>"
   ```

6. **Create a Live ServiceNow Incident from a real pipeline failure log**
   ```powershell
   ./scripts/New-ServiceNowIncident.ps1 `
     -LogFile "./tests/sample-failure.log" `
     -PipelineName "prod-terraform-apply"
   ```

7. **Wire into CI/CD pipelines**
   - Add `SN_INSTANCE_URL`, `SN_USER`, and `SN_PASSWORD` as repository secrets; call `New-ServiceNowIncident.ps1` on `if: failure()` steps as shown in [.github/workflows/failure-rca.yml](./.github/workflows/failure-rca.yml) and [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
