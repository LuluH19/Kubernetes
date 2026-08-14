#!/usr/bin/env bash
# Demarre le poste de travail (VS Code dans le navigateur, avec kubectl,
# terraform et ansible) sur le meme reseau Docker que le cluster kind.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

CLUSTER=lab

if ! docker info >/dev/null 2>&1; then
  echo "Docker Desktop n'est pas lance. Demarrez-le, puis relancez ce script." >&2
  exit 1
fi

if ! kind get clusters 2>/dev/null | grep -qx "$CLUSTER"; then
  echo "Cluster kind '$CLUSTER' introuvable, creation (voir ../cluster/kind.yaml)..."
  kind create cluster --name "$CLUSTER" --config ../cluster/kind.yaml
fi

echo "Export du kubeconfig (adresse interne au reseau Docker 'kind')..."
kind get kubeconfig --name "$CLUSTER" --internal > kubeconfig

echo "Construction et demarrage du conteneur..."
docker compose up -d --build

echo "Attente du mot de passe genere par code-server..."
MOT_DE_PASSE=""
for _ in $(seq 1 15); do
  MOT_DE_PASSE="$(docker compose exec -T code-server sh -c \
    "grep '^password:' /home/coder/.config/code-server/config.yaml 2>/dev/null | cut -d' ' -f2" \
    2>/dev/null || true)"
  [ -n "$MOT_DE_PASSE" ] && break
  sleep 1
done

echo
echo "Pret. Ouvrez : http://localhost:8080"
if [ -n "$MOT_DE_PASSE" ]; then
  echo "Mot de passe : $MOT_DE_PASSE"
else
  echo "Mot de passe pas encore genere, relancez : docker compose exec code-server cat /home/coder/.config/code-server/config.yaml"
fi
