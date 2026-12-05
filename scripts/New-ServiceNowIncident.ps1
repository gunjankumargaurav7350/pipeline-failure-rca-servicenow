[CmdletBinding()]
param(
    [string]$LogFile = "./tests/sample-failure.log",
    [string]$PipelineName = "prod-terraform-apply",
    [string]$ServiceNowUrl = $env:SN_INSTANCE_URL,
    [string]$ServiceNowUser = $env:SN_USER,
    [string]$ServiceNowPass = $env:SN_PASSWORD,
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$rca = node "$PSScriptRoot/extract-rca.js" "$LogFile" | ConvertFrom-Json
$payload = @{
    short_description = "[$($rca.category)] Pipeline '$PipelineName' failed"
    description       = "Automated RCA: $($rca.category)`nRecommended Fix: $($rca.remediation)"
    urgency           = "2"
    impact            = "2"
    category          = "Cloud Infrastructure"
}

if ($DryRun -or -not $ServiceNowUrl) {
    Write-Host "[DRY-RUN] ServiceNow Incident Payload:"
    Write-Host ($payload | ConvertTo-Json)
    exit 0
}

$pair = "$ServiceNowUser`:$ServiceNowPass"
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($pair))
$hdr = @{ Authorization = "Basic $b64"; "Content-Type" = "application/json" }
Invoke-RestMethod -Uri "$ServiceNowUrl/api/now/table/incident" -Method Post -Headers $hdr -Body ($payload | ConvertTo-Json) | Out-Null
