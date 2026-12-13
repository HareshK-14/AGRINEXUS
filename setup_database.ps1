# =========================================================================
# AgriNexus AI - Automated PostgreSQL Database Setup (PowerShell)
# =========================================================================

$ErrorActionPreference = "Continue"

Write-Host "=========================================================================" -ForegroundColor Green
Write-Host " AgriNexus AI - Automated PostgreSQL Database Setup" -ForegroundColor Green
Write-Host "=========================================================================" -ForegroundColor Green

$pgBin = "C:\Program Files\PostgreSQL\18\bin"
$psqlPath = Join-Path $pgBin "psql.exe"

if (-not (Test-Path $psqlPath)) {
    $psqlCmd = Get-Command psql -ErrorAction SilentlyContinue
    if ($null -eq $psqlCmd) {
        Write-Error "psql.exe not found in '$pgBin' or in system PATH. Please check PostgreSQL installation."
        return
    }
    $psqlPath = "psql"
}

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$initSql = Join-Path $scriptDir "backend\src\main\resources\db\init_db.sql"
$v1Sql   = Join-Path $scriptDir "backend\src\main\resources\db\migration\V1__init_schema.sql"
$v2Sql   = Join-Path $scriptDir "backend\src\main\resources\db\migration\V2__seed_data.sql"

Write-Host "`n[1/3] Creating 'agrinexus' role and database..." -ForegroundColor Yellow
Write-Host "Enter your 'postgres' superuser password if prompted:"
& $psqlPath -U postgres -h localhost -p 5432 -f $initSql

Write-Host "`n[2/3] Applying V1 Schema Migration to 'agrinexus' database..." -ForegroundColor Yellow
$env:PGPASSWORD = "agrinexus123"
& $psqlPath -U agrinexus -d agrinexus -h localhost -p 5432 -f $v1Sql

Write-Host "`n[3/3] Applying V2 Demo Seed Data..." -ForegroundColor Yellow
& $psqlPath -U agrinexus -d agrinexus -h localhost -p 5432 -f $v2Sql
$env:PGPASSWORD = $null

Write-Host "`n=========================================================================" -ForegroundColor Green
Write-Host " PostgreSQL setup for AgriNexus AI complete!" -ForegroundColor Green
Write-Host " Database: agrinexus" -ForegroundColor Cyan
Write-Host " User:     agrinexus" -ForegroundColor Cyan
Write-Host " Password: agrinexus123" -ForegroundColor Cyan
Write-Host " Port:     5432" -ForegroundColor Cyan
Write-Host "=========================================================================" -ForegroundColor Green
