@echo off
setlocal enabledelayedexpansion

echo =========================================================================
echo AgriNexus AI - Automated PostgreSQL Database Setup
echo =========================================================================

set PG_BIN=C:\Program Files\PostgreSQL\18\bin
if not exist "%PG_BIN%\psql.exe" (
    echo [INFO] Searching for psql.exe on PATH...
    where psql >nul 2>&1
    if errorlevel 1 (
        echo [ERROR] psql.exe not found in "%PG_BIN%" or system PATH!
        echo Please ensure PostgreSQL is installed or add its bin directory to PATH.
        pause
        exit /b 1
    ) else (
        set PSQL_CMD=psql
    )
) else (
    set PSQL_CMD="%PG_BIN%\psql.exe"
)

echo [1/3] Connecting to PostgreSQL to create 'agrinexus' role and database...
echo Please enter the password for PostgreSQL superuser 'postgres' if prompted.
%PSQL_CMD% -U postgres -h localhost -p 5432 -f "%~dp0backend\src\main\resources\db\init_db.sql"

if errorlevel 1 (
    echo [WARNING] Initializing via 'postgres' user encountered an issue.
    echo Trying to connect directly to 'agrinexus' database...
)

echo.
echo [2/3] Applying V1 Schema Migration...
set PGPASSWORD=agrinexus123
%PSQL_CMD% -U agrinexus -d agrinexus -h localhost -p 5432 -f "%~dp0backend\src\main\resources\db\migration\V1__init_schema.sql"

echo.
echo [3/3] Applying V2 Seed Data...
%PSQL_CMD% -U agrinexus -d agrinexus -h localhost -p 5432 -f "%~dp0backend\src\main\resources\db\migration\V2__seed_data.sql"
set PGPASSWORD=

echo.
echo =========================================================================
echo Database setup completed successfully!
echo Database: agrinexus
echo User:     agrinexus
echo Password: agrinexus123
echo Port:     5432
echo =========================================================================
echo.
pause
