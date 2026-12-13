@echo off
setlocal enabledelayedexpansion

echo =========================================================================
echo AgriNexus AI - Master Launcher
echo =========================================================================

REM Locate Python executable
set PYTHON_CMD=python
if exist "%LOCALAPPDATA%\Programs\Python\Python314\python.exe" (
    set PYTHON_CMD="%LOCALAPPDATA%\Programs\Python\Python314\python.exe"
)

echo Detected Python: %PYTHON_CMD%
echo.
echo Choose an option to run:
echo [1] Start Spring Boot Backend (Port 8085)
echo [2] Start ML Service (Port 8001)
echo [3] Start React Frontend (Port 5173)
echo [4] Start ALL Services (Opens ML, Backend, and Frontend in separate windows)
echo [5] Re-run Database Setup (Seed & Migrations)
echo.
set /p choice="Enter choice [1-5]: "

if "%choice%"=="1" (
    cd /d "%~dp0backend"
    echo Starting Spring Boot Backend on http://localhost:8085...
    mvn spring-boot:run
) else if "%choice%"=="2" (
    cd /d "%~dp0ml-service"
    if not exist "venv" (
        echo Creating Python virtual environment...
        %PYTHON_CMD% -m venv venv
    )
    call venv\Scripts\activate.bat
    echo Installing/verifying dependencies...
    pip install -r requirements.txt
    echo Pre-training ML models...
    python scripts/train_models.py
    echo Starting FastAPI ML server on http://localhost:8001...
    python -m uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
) else if "%choice%"=="3" (
    cd /d "%~dp0frontend"
    echo Starting React Vite Frontend on http://localhost:5173...
    npm run dev
) else if "%choice%"=="4" (
    echo [1/3] Launching ML Service...
    start "AgriNexus ML Service (Port 8001)" cmd /k "cd /d %~dp0ml-service && call venv\Scripts\activate.bat && python -m uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload"

    echo [2/3] Launching Spring Boot Backend...
    start "AgriNexus Backend (Port 8085)" cmd /k "cd /d %~dp0backend && mvn spring-boot:run"

    echo [3/3] Launching React Frontend...
    start "AgriNexus Frontend (Port 5173)" cmd /k "cd /d %~dp0frontend && npm run dev"

    echo.
    echo =========================================================================
    echo All services started in their respective windows!
    echo Frontend: http://localhost:5173
    echo Backend:  http://localhost:8085 (Swagger: http://localhost:8085/swagger-ui.html)
    echo ML API:   http://localhost:8001 (Docs:    http://localhost:8001/docs)
    echo =========================================================================
) else if "%choice%"=="5" (
    call "%~dp0setup_database.bat"
) else (
    echo Invalid choice.
)
pause
