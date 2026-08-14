#!/usr/bin/env bash
# Arrete le poste de travail. Le cluster kind et le mot de passe
# (volume code-server-config) restent en place.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
docker compose down
