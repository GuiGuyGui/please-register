@echo off
title PLEASE, REGISTER! - Guiche 04 (IA Groq)
color 0A

echo =======================================================
echo     INICIANDO PLEASE, REGISTER! (GUICHE 04 + IA GROQ)
echo =======================================================
echo.

cd /d "%~dp0"

python --version >nul 2>nul
if errorlevel 1 (
    echo [ERRO] Python 3 nao encontrado no PATH!
    pause
    exit /b
)

echo [1/2] Abrindo navegador em http://127.0.0.1:8772...
start "" "http://127.0.0.1:8772"

echo [2/2] Servidor + Proxy IA Groq (HiWaifu) online!
echo Feche esta janela para encerrar o jogo.
echo =======================================================
python server.py
pause
