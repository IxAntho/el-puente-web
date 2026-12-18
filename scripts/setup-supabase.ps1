#Requires -Version 5.1
param(
    [string]$CliPath = 'supabase',
    [switch]$PrepareOnly
)

$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$envPath = Join-Path $repo '.env.local'
$adminOrigin = 'http://localhost:3000'
$uuidPattern = '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$managedKeys = @('SUPABASE_URL', 'SUPABASE_PUBLISHABLE_KEY', 'EL_PUENTE_ADMIN_ORIGIN',
    'EL_PUENTE_ADMIN_ENABLED', 'EL_PUENTE_CMS_SERVER_KEY')
$managedLine = '^\s*(?:export\s+)?(' + ($managedKeys -join '|') + ')\s*=(.*)$'
$reviewedMigrations = @('20261211000100_content_management.sql', '20261211000200_approved_website_content.sql',
    '20261217000100_admin_security.sql', '20261218000100_importation_cycles.sql')

function Invoke-Supabase {
    & $cli.Source --workdir $repo --agent no @args
    if ($LASTEXITCODE -ne 0) {
        throw 'Supabase CLI failed. Review the command output privately before retrying.'
    }
}

function Save-LocalSettings([System.Collections.IDictionary]$settings) {
    $temporary = $envPath + '.' + [guid]::NewGuid().ToString('N') + '.tmp'
    try {
        $updated = @($unmanagedLines) + @(
            foreach ($name in $settings.Keys) { "$name=$($settings[$name])" }
        )
        [IO.File]::WriteAllLines($temporary, [string[]]$updated, $utf8)
        if ([IO.File]::Exists($envPath)) {
            [IO.File]::Replace($temporary, $envPath, [NullString]::Value)
        } else {
            [IO.File]::Move($temporary, $envPath)
        }
    } finally {
        if ([IO.File]::Exists($temporary)) { [IO.File]::Delete($temporary) }
    }
}

$cli = Get-Command $CliPath -CommandType Application
if ((Invoke-Supabase --version | Out-String).Trim() -notmatch '^v?3\.6\.0$') {
    throw 'Use Supabase CLI 3.6.0. See docs/CONTENT-MANAGEMENT.md for the native Windows releases.'
}
$migrations = @(Get-ChildItem -LiteralPath (Join-Path $repo 'supabase/migrations') -Filter '*.sql' -File |
    Select-Object -ExpandProperty Name | Sort-Object)
if (($migrations -join ',') -cne ($reviewedMigrations -join ',')) {
    throw 'The migration set differs from the four reviewed migrations.'
}
foreach ($name in $managedKeys) {
    if ([Environment]::GetEnvironmentVariable($name, 'Process')) {
        throw "Clear the process override $name before using this setup."
    }
}
$overridePath = Join-Path $repo '.env.development.local'
if ((Test-Path -LiteralPath $overridePath) -and
    (Get-Content -LiteralPath $overridePath | Where-Object { $_ -match $managedLine })) {
    throw 'Remove conflicting CMS settings from .env.development.local before continuing.'
}

$current = @{}
$unmanagedLines = @(
    if (Test-Path -LiteralPath $envPath) {
        foreach ($line in Get-Content -LiteralPath $envPath -Encoding UTF8) {
            if ($line -match $managedLine) {
                if ($current.ContainsKey($Matches[1])) { throw 'Remove duplicate CMS environment settings.' }
                $current[$Matches[1]] = $Matches[2].Trim().Trim('"').Trim("'")
            } else {
                $line
            }
        }
    }
)

$ref = (Read-Host 'Development project reference from the Supabase dashboard').Trim()
if ($ref -cnotmatch '^[a-z]{20}$') { throw 'Invalid project reference.' }
$target = "--remote=$ref"
$url = "https://$ref.supabase.co"
if (($current.SUPABASE_URL -and $current.SUPABASE_URL.TrimEnd('/') -cne $url) -or
    ($current.EL_PUENTE_ADMIN_ORIGIN -and $current.EL_PUENTE_ADMIN_ORIGIN.TrimEnd('/') -cne $adminOrigin) -or
    ($current.EL_PUENTE_ADMIN_ENABLED -eq '1' -and !$current.SUPABASE_URL)) {
    throw 'The checkout already has a different CMS target. Use a separate private development checkout.'
}

$projects = (Invoke-Supabase projects list --output json | Out-String) | ConvertFrom-Json
$match = @($projects | Where-Object { $_.ref -ceq $ref -and $_.name -ceq 'el-puente-dev' })
if ($match.Count -ne 1) {
    throw 'The signed-in Supabase account must have access to the specified el-puente-dev project.'
}
Write-Host "Selected project el-puente-dev ($ref), region $($match[0].region)."
if ((Read-Host 'Confirm this is the dedicated Free development project with the Auth settings from the guide. Type DEV') -cne 'DEV') {
    throw 'Development project confirmation required.'
}

$key = $current.SUPABASE_PUBLISHABLE_KEY
if (!$key) { $key = (Read-Host 'Development project publishable key from Connect').Trim() }
if ($key -cnotmatch '^sb_publishable_[a-zA-Z0-9_-]+$') {
    throw 'Use the publishable key from the development project Connect dialog.'
}

$serverKey = $current.EL_PUENTE_CMS_SERVER_KEY
if (!$serverKey) {
    $random = [Security.Cryptography.RandomNumberGenerator]::Create()
    try {
        $bytes = New-Object byte[] 32
        $random.GetBytes($bytes)
        $serverKey = [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()
    } finally { $random.Dispose() }
}
if ($serverKey -cnotmatch '^[0-9a-f]{64}$') { throw 'The existing CMS server credential has an invalid format.' }

Invoke-Supabase db push $target --skip-vault --dry-run
if ((Read-Host 'Review the approved migration versions in the guide. Type APPLY to continue') -cne 'APPLY') {
    throw 'Migration confirmation required.'
}
Invoke-Supabase db push $target --skip-vault --yes

$settings = [ordered]@{
    SUPABASE_URL = $url
    SUPABASE_PUBLISHABLE_KEY = $key
    EL_PUENTE_ADMIN_ORIGIN = $adminOrigin
    EL_PUENTE_ADMIN_ENABLED = if ($current.EL_PUENTE_ADMIN_ENABLED -eq '1') { '1' } else { '0' }
    EL_PUENTE_CMS_SERVER_KEY = $serverKey
}
$null = Invoke-RestMethod -Uri "$url/rest/v1/cms_published?select=id&limit=1" -Headers @{ apikey = $key } `
    -TimeoutSec 15 -MaximumRedirection 0 -UseBasicParsing
$result = (Invoke-Supabase db query $target --read-only --output json `
    --file (Join-Path $PSScriptRoot 'verify-supabase.sql') | Out-String) | ConvertFrom-Json
$requiredChecks = @('reviewed_migrations_applied', 'cms_rls_enabled', 'public_snapshots_readable',
    'drafts_private', 'audit_private', 'direct_writes_blocked', 'anonymous_save_blocked',
    'anonymous_publication_blocked', 'import_cycles_permissions')
foreach ($check in $requiredChecks) {
    if ($result.$check -isnot [bool] -or !$result.$check) { throw "Database preflight failed: $check." }
}
Write-Host "Database preflight passed. Editorial records: $($result.entries). Published snapshots: $($result.snapshots)."
Save-LocalSettings $settings
if ($PrepareOnly) { return }

Write-Host 'Use a private terminal. Sign in with the owner-approved Auth account and verify its authenticator.'
Push-Location $repo
try {
    & node '--env-file=.env.local' 'scripts/enroll-admin.mjs'
    if ($LASTEXITCODE -ne 0) { throw 'Authenticator verification failed.' }
} finally { Pop-Location }
$userId = (Read-Host 'Verified user UUID printed by enrollment').Trim()
$factorId = (Read-Host 'Approved factor UUID printed by enrollment').Trim()
if ($userId -cnotmatch $uuidPattern -or $factorId -cnotmatch $uuidPattern) {
    throw 'Both enrollment identifiers must be UUIDs.'
}
if ((Read-Host 'Verify the identity and matching factor in Supabase Auth. Type ACTIVATE to enable CMS administration') -cne 'ACTIVATE') {
    throw 'Administrator activation confirmation required.'
}

$sha256 = [Security.Cryptography.SHA256]::Create()
try {
    $digest = [BitConverter]::ToString($sha256.ComputeHash($utf8.GetBytes($serverKey))).Replace('-', '').ToLowerInvariant()
} finally { $sha256.Dispose() }
$sql = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'activate-supabase-admin.sql'))
$sql = $sql.Replace('__USER_UUID__', $userId).Replace('__FACTOR_UUID__', $factorId).Replace('__KEY_DIGEST__', $digest)
$sqlPath = Join-Path $repo ('.cms-activation-' + [guid]::NewGuid().ToString('N') + '.tmp')
try {
    [IO.File]::WriteAllText($sqlPath, $sql, $utf8)
    Invoke-Supabase db query $target --file $sqlPath --yes
} finally {
    if ([IO.File]::Exists($sqlPath)) { [IO.File]::Delete($sqlPath) }
}

$settings['EL_PUENTE_ADMIN_ENABLED'] = '1'
Save-LocalSettings $settings
Write-Host 'Development CMS configured. Start Next.js bound to 127.0.0.1 and open http://localhost:3000/admin.'
