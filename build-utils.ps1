# my-link-de -- AI context token-saving PowerShell build wrappers
# Usage: . .\build-utils.ps1  (dot-source into current session)
# Or add to your profile: Add-Content $PROFILE '. "C:\Users\kimda\OneDrive\Desktop\my-link-de\build-utils.ps1"'

$PROJECT_ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path

# ---------------------------------------------------------------
# nb  (next build) -- show only errors, save full log to build.log
# ---------------------------------------------------------------
function nb {
    Write-Host "[nb] npm run build  (full log -> build.log)" -ForegroundColor Cyan
    $logFile = Join-Path $PROJECT_ROOT "build.log"

    npm.cmd run build 2>&1 | Tee-Object -FilePath $logFile | ForEach-Object {
        # Drop webpack at-chain stack traces (token bomb prevention)
        if ($_ -notmatch "^\s+at ") {
            if ($_ -match "error|Error|failed|Failed") {
                Write-Host $_ -ForegroundColor Red
            } elseif ($_ -match "warn|WARN|warning") {
                Write-Host $_ -ForegroundColor Yellow
            } elseif ($_ -match "Route|Size|chunks|First Load|compiled|Generating") {
                Write-Host $_ -ForegroundColor Green
            } elseif ($_ -match "^>") {
                Write-Host $_ -ForegroundColor Cyan
            }
        }
    }

    Write-Host "" 
    Write-Host "-- Build summary (build.log last 15 lines) --" -ForegroundColor Cyan
    if (Test-Path $logFile) {
        Get-Content $logFile -Tail 15 | Where-Object {
            $_ -match "Route|Size|error|Error|success|compiled|failed|not-found"
        }
    }
}

# ---------------------------------------------------------------
# ni  (npm install) -- show install summary only
# ---------------------------------------------------------------
function ni {
    param([string]$Package = "")
    $logFile = Join-Path $PROJECT_ROOT "install.log"

    if ($Package) {
        Write-Host "[ni] npm install $Package  (log -> install.log)" -ForegroundColor Cyan
        npm.cmd install $Package 2>&1 | Tee-Object -FilePath $logFile | Where-Object {
            $_ -match "added|removed|changed|vulnerabilit|error|Error|warn"
        } | ForEach-Object {
            if ($_ -match "error|Error") { Write-Host $_ -ForegroundColor Red }
            elseif ($_ -match "warn")    { Write-Host $_ -ForegroundColor Yellow }
            else                          { Write-Host $_ -ForegroundColor Green }
        }
    } else {
        Write-Host "[ni] npm install  (log -> install.log)" -ForegroundColor Cyan
        npm.cmd install 2>&1 | Tee-Object -FilePath $logFile | Where-Object {
            $_ -match "added|removed|changed|vulnerabilit|error|Error"
        } | ForEach-Object {
            if ($_ -match "error|Error") { Write-Host $_ -ForegroundColor Red }
            else                          { Write-Host $_ -ForegroundColor Green }
        }
    }
}

# ---------------------------------------------------------------
# show-errors -- extract key errors from last build log
# ---------------------------------------------------------------
function show-errors {
    param([string]$LogFile = "build.log", [int]$Lines = 40)
    $path = Join-Path $PROJECT_ROOT $LogFile
    if (-not (Test-Path $path)) {
        Write-Host "Log file not found: $path" -ForegroundColor Yellow
        return
    }
    Write-Host "-- $LogFile key errors (stack traces removed) --" -ForegroundColor Cyan
    Get-Content $path | Where-Object {
        $_ -match "error|Error|failed|Failed|Cannot|unknown|warn" -and
        $_ -notmatch "^\s+at "
    } | Select-Object -Last $Lines
}

# ---------------------------------------------------------------
# dev  -- start next dev server
# ---------------------------------------------------------------
function dev {
    Write-Host "[dev] next dev" -ForegroundColor Cyan
    Set-Location $PROJECT_ROOT
    npm.cmd run dev
}

Write-Host "build-utils loaded. Commands: nb, ni, show-errors, dev" -ForegroundColor Green
