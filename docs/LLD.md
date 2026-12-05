# Low-Level Design — Pipeline Failure RCA & ServiceNow

- `scripts/extract-rca.js`: Matches failure logs against `SIGNATURES` (`TERRAFORM_STATE_LOCK`, `AZURE_AUTH_EXPIRED`, `QUOTA_EXCEEDED`, `NETWORK_TIMEOUT`).
- `scripts/New-ServiceNowIncident.ps1`: Builds incident JSON and posts to `$ServiceNowUrl/api/now/table/incident`.

```mermaid
sequenceDiagram
    autonumber
    participant CI as Failed Stage
    participant PS as New-ServiceNowIncident.ps1
    participant JS as extract-rca.js
    participant SN as ServiceNow API
    CI->>PS: Trigger on job failure
    PS->>JS: Parse log file
    JS-->>PS: Category + remediation hint
    PS->>SN: POST /api/now/table/incident
```
