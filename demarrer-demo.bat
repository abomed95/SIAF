@echo off
chcp 65001 >nul
title SIAF - Demonstration du site
echo.
echo ============================================
echo   SIAF - Installation et lancement de la demo
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas installe.
  echo Installez la version LTS depuis https://nodejs.org puis relancez ce fichier.
  start "" https://nodejs.org
  pause
  exit /b 1
)
where git >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Git n'est pas installe.
  echo Installez Git depuis https://git-scm.com puis relancez ce fichier.
  start "" https://git-scm.com/download/win
  pause
  exit /b 1
)

cd /d "%~dp0"
if exist "SIAF\package.json" (
  echo [1/4] Mise a jour du projet...
  cd SIAF
  git fetch origin claude/new-session-p8dv6c
  git checkout claude/new-session-p8dv6c
  git pull origin claude/new-session-p8dv6c
) else (
  echo [1/4] Telechargement du projet ^(connexion GitHub demandee si necessaire^)...
  git clone --branch claude/new-session-p8dv6c https://github.com/abomed95/SIAF.git
  if errorlevel 1 ( echo [ERREUR] Telechargement impossible. & pause & exit /b 1 )
  cd SIAF
)

echo [2/4] Installation des dependances ^(1 a 2 minutes^)...
call npm ci
if errorlevel 1 ( echo [ERREUR] Installation impossible. & pause & exit /b 1 )

echo [3/4] Preparation du site ^(moins d'une minute^)...
call npm run build
if errorlevel 1 ( echo [ERREUR] Preparation impossible. & pause & exit /b 1 )

rem Port dedie a la demo SIAF (le port 3000 peut etre pris par une autre application)
set PORT=3210
:cherche_port
netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul
if not errorlevel 1 (
  echo Le port %PORT% est deja utilise, essai du suivant...
  set /a PORT=%PORT%+1
  goto cherche_port
)

echo [4/4] Lancement : le navigateur va s'ouvrir sur http://localhost:%PORT%
echo Pour arreter la demo, fermez cette fenetre.
start "" cmd /c "timeout /t 6 >nul & start http://localhost:%PORT%"
call npx next start -p %PORT%
pause
