@echo off
rem Starts God's Eye View, WorldView and the feature explorer.
setlocal
set "NODE_EXE=node"
if exist "%LOCALAPPDATA%\nvm\v24.22.1\node.exe" set "NODE_EXE=%LOCALAPPDATA%\nvm\v24.22.1\node.exe"
"%NODE_EXE%" "%~dp0explorer\start.mjs" %*
if errorlevel 1 pause
