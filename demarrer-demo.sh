#!/usr/bin/env bash
# SIAF - installation et lancement de la démonstration (Mac / Linux)
# Usage : double-cliquer (Mac : clic droit > Ouvrir) ou lancer « bash demarrer-demo.sh »
set -e
cd "$(dirname "$0")"
echo "=== SIAF - Installation et lancement de la démo ==="

command -v node >/dev/null 2>&1 || { echo "[ERREUR] Node.js manquant : installez la version LTS depuis https://nodejs.org"; (open https://nodejs.org || xdg-open https://nodejs.org) 2>/dev/null; exit 1; }
command -v git >/dev/null 2>&1 || { echo "[ERREUR] Git manquant : installez-le depuis https://git-scm.com"; exit 1; }

BRANCHE=claude/new-session-p8dv6c
if [ -f SIAF/package.json ]; then
  echo "[1/4] Mise à jour du projet..."
  cd SIAF && git fetch origin "$BRANCHE" && git checkout "$BRANCHE" && git pull origin "$BRANCHE"
elif [ -f package.json ] && grep -q '"siaf-site"' package.json; then
  echo "[1/4] Projet déjà présent."
else
  echo "[1/4] Téléchargement du projet (connexion GitHub demandée si nécessaire)..."
  git clone --branch "$BRANCHE" https://github.com/abomed95/SIAF.git
  cd SIAF
fi

echo "[2/4] Installation des dépendances (1 à 2 minutes)..."
npm ci
echo "[3/4] Préparation du site (moins d'une minute)..."
npm run build

echo "[4/4] Lancement : le navigateur va s'ouvrir sur http://localhost:3000 (Ctrl+C pour arrêter)"
( sleep 6; (open http://localhost:3000 || xdg-open http://localhost:3000) >/dev/null 2>&1 ) &
npm start
