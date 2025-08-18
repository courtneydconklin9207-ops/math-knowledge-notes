@echo off
setlocal enabledelayedexpansion

REM Novel-OS Claude Code Setup Script for Windows
REM This script installs Novel-OS commands for Claude Code

echo [INFO] Novel-OS Claude Code Setup for Windows
echo ==========================================
echo.

REM Check if Novel-OS base installation is present
if not exist "%USERPROFILE%\.novel-os\instructions" goto missing_installation
if not exist "%USERPROFILE%\.novel-os\standards" goto missing_installation
goto continue_setup

:missing_installation
echo [WARN]  Novel-OS base installation not found!
echo.
echo Please install the Novel-OS base installation first:
echo.
echo Option 1 - Run the Windows batch file:
echo   setup.bat
echo.
echo Option 2 - Manual installation:
echo   Follow instructions in the Novel-OS README
echo.
exit /b 1

:continue_setup
REM Base URL for raw GitHub content
set BASE_URL=https://raw.githubusercontent.com/forsonny/book-os/main

REM Create directories
echo [INFO] Creating directories...
if not exist "%USERPROFILE%\.claude\commands" mkdir "%USERPROFILE%\.claude\commands"
if not exist "%USERPROFILE%\.claude\agents" mkdir "%USERPROFILE%\.claude\agents"

REM Download command files for Claude Code
echo.
echo [INFO] Downloading Claude Code command files to %USERPROFILE%\.claude\commands\

REM Commands
set commands=plan-novel create-outline write-scenes analyze-manuscript

for %%c in (%commands%) do (
    if exist "%USERPROFILE%\.claude\commands\%%c.md" (
        echo   [WARN]  %USERPROFILE%\.claude\commands\%%c.md already exists - skipping
    ) else (
        curl -s -o "%USERPROFILE%\.claude\commands\%%c.md" "%BASE_URL%/commands/%%c.md"
        echo   [OK] %USERPROFILE%\.claude\commands\%%c.md
    )
)

REM Download Claude Code agents
echo.
echo [INFO] Downloading Claude Code subagents to %USERPROFILE%\.claude\agents\

REM List of agent files to download
set agents=prose-reviewer context-researcher writing-workflow manuscript-creator date-checker continuity-checker

for %%a in (%agents%) do (
    if exist "%USERPROFILE%\.claude\agents\%%a.md" (
        echo   [WARN]  %USERPROFILE%\.claude\agents\%%a.md already exists - skipping
    ) else (
        curl -s -o "%USERPROFILE%\.claude\agents\%%a.md" "%BASE_URL%/claude-code/agents/%%a.md"
        echo   [OK] %USERPROFILE%\.claude\agents\%%a.md
    )
)

echo.
echo [OK] Novel-OS Claude Code installation complete!
echo.
echo [INFO] Files installed to:
echo    %USERPROFILE%\.claude\commands\        - Claude Code novel writing commands
echo    %USERPROFILE%\.claude\agents\          - Claude Code specialized writing subagents
echo.
echo Next steps:
echo.
echo Start a new novel project with:
echo   /plan-novel
echo.
echo Add Novel-OS to an existing manuscript with:
echo   /analyze-manuscript
echo.
echo Create a story outline with:
echo   /create-outline ^(or simply ask 'what's next?'^)
echo.
echo Write scenes and chapters with:
echo   /write-scenes
echo.
echo Happy novel writing with AI assistance! [INFO]echo.