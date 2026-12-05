# High-Level Design — Pipeline Failure RCA & ServiceNow

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    FAIL["Failed Pipeline Job"] --> LOG["Fetch Error Log"]
    LOG --> RCA["extract-rca.js"]
    RCA --> MSG["Teams / Email Notification"]
    RCA --> SN["New-ServiceNowIncident.ps1 -> ServiceNow Table API"]
```
