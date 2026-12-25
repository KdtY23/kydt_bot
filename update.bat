@echo off
echo Updating Discord Bot from Git...
echo.

REM Set your repository URL here
set REPO_URL=https://github.com/KdtY23/kydt_bot

REM Check if .git folder exists (already cloned)
if exist ".git" (
    echo Repository exists, pulling latest changes...
    git pull
) else (
    echo Cloning repository...
    git clone %REPO_URL% .
)

echo.
echo Installing/Updating dependencies...
call npm install

echo.
echo Update complete!
echo Run start.bat to start the bot.
pause
