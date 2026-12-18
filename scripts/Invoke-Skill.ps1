<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-landing-page-copy-pas-aida.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-landing-page-copy-pas-aida'
)

$ErrorActionPreference = 'Stop'
$SkillId = '312'
$SkillSlug = 'seo-landing-page-copy-pas-aida'
$RepoUrl = 'https://github.com/vbc-official/seo-landing-page-copy-pas-aida.git'

$RequiredInputs = @(
    @{ Field = 'Product & Offer Details'; Detail = 'Core product capability, pricing/trial structure, setup time, and primary conversion goal (demo, signup, purchase).' },
    @{ Field = 'Target Persona & Awareness Level'; Detail = 'Buyer role, top 3 pains, current workaround/status quo, and whether traffic is cold, problem-aware, or solution-aware.' },
    @{ Field = 'Proof & Differentiators'; Detail = 'Customer metrics, case study quotes, security badges, integrations, and what competitors fail to do.' },
    @{ Field = 'Traffic Source Context'; Detail = 'Whether visitors arrive from organic search, Google Ads, LinkedIn Ads, or outbound email.' }
)
$Checklist = @(
    'Section-by-section landing page copy deck (Hero, Problem, Mechanism, Features, Proof, FAQ, Final CTA).',
    '2-3 alternative H1/subheadline variants for A/B testing.',
    'Visual direction notes specifying what screenshot, diagram, or metric accompanies each block.',
    '5-second clarity and objection-coverage verification checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Conversion Landing Page Copywriting Using Value-First Frameworks'
            Category = 'SEO, Content & Copywriting'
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
