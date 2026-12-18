<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-support-triage-sla-macros.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-support-triage-sla-macros'
)

$ErrorActionPreference = 'Stop'
$SkillId = '369'
$SkillSlug = 'sal-support-triage-sla-macros'
$RepoUrl = 'https://github.com/vbc-official/sal-support-triage-sla-macros.git'

$RequiredInputs = @(
    @{ Field = 'Customer Tier & SLA Matrix'; Detail = 'Contractual SLA commitments by plan (Enterprise, Pro, Standard) and business hours.' },
    @{ Field = 'Severity Definitions'; Detail = 'Objective criteria separating P1 (Outage), P2 (Degraded), P3 (Minor), and P4 (Question).' },
    @{ Field = 'Escalation Routing Map'; Detail = 'On-call engineering, Tier 2 support, and CSM notification triggers.' },
    @{ Field = 'Top 20 Ticket Categories'; Detail = 'Most frequent recurring issues and current average resolution times.' }
)
$Checklist = @(
    'P1-P4 severity classification matrix with clear examples and escalation owners.',
    'Tiered SLA response and ongoing update cadence table.',
    'Top 15 modular, empathetic response macros with personalization prompts.',
    'Weekly support operations dashboard (FRT, Resolution Time, Reopen Rate, CSAT).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Support Ticket Triage, SLA Tiers, and Empathetic Response Macros'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
