<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-community-led-growth-ambassadors.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-community-led-growth-ambassadors'
)

$ErrorActionPreference = 'Stop'
$SkillId = '348'
$SkillSlug = 'gro-community-led-growth-ambassadors'
$RepoUrl = 'https://github.com/vbc-official/gro-community-led-growth-ambassadors.git'

$RequiredInputs = @(
    @{ Field = 'Power User & NPS Data'; Detail = 'Users with top 10% product usage, 9-10 NPS scores, or active community forum/social participation.' },
    @{ Field = 'Program Budget & Perks'; Detail = 'Available perks (free pro/team licenses, beta access, event invites, rev-share, exclusive merch).' },
    @{ Field = 'Target Outcomes'; Detail = 'Primary goals (peer support deflection, UGC/case studies, campus/city events, or referral signups).' },
    @{ Field = 'Community Platform & Attribution'; Detail = 'Hosting platform (Slack, Discord, Circle) and referral/UTM tracking mechanism.' }
)
$Checklist = @(
    'Power-user identification query and initial 30-person invite list.',
    'Ambassador tier & perks structure with clear Terms of Participation.',
    'Onboarding welcome kit and monthly mission calendar.',
    'Program KPI tracker (referrals, UGC, community deflection, active rate).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Turning Power Users into Community Ambassadors and Advocates'
            Category = 'Growth, Paid Ads & CRO'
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
