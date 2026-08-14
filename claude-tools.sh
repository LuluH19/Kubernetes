#!/usr/bin/env bash
# =============================================================================
# claude-tools.sh — Installe et gère les 13 skills & plugins Claude Code
# recommandés dans l'article de Camille Roux (top 2026).
#
# Usage :
#   ./claude-tools.sh list                    # liste les outils disponibles
#   ./claude-tools.sh install <nom>           # installe un outil
#   ./claude-tools.sh install starter         # installe le pack de démarrage
#   ./claude-tools.sh install all             # installe tout (déconseillé !)
#   ./claude-tools.sh update <nom|all>        # met à jour (git pull)
#   ./claude-tools.sh remove <nom>            # désinstalle
#   ./claude-tools.sh status                  # ce qui est installé
#
# Les skills sont clonées dans ~/.claude/skills/<nom>
# Les outils annexes (dashboards, replay...) dans ~/.claude/tools/<nom>
# =============================================================================

set -euo pipefail

CLAUDE_DIR="${CLAUDE_DIR:-$HOME/.claude}"
SKILLS_DIR="$CLAUDE_DIR/skills"
TOOLS_DIR="$CLAUDE_DIR/tools"

# --- Couleurs -----------------------------------------------------------------
if [[ -t 1 ]]; then
  BOLD=$'\033[1m'; GREEN=$'\033[32m'; YELLOW=$'\033[33m'; RED=$'\033[31m'
  CYAN=$'\033[36m'; RESET=$'\033[0m'
else
  BOLD=""; GREEN=""; YELLOW=""; RED=""; CYAN=""; RESET=""
fi

info()  { echo "${CYAN}[i]${RESET} $*"; }
ok()    { echo "${GREEN}[✓]${RESET} $*"; }
warn()  { echo "${YELLOW}[!]${RESET} $*"; }
fail()  { echo "${RED}[✗]${RESET} $*" >&2; exit 1; }

# --- Catalogue ----------------------------------------------------------------
# format : nom|type|repo_github|description
# types : claudemd (fichier CLAUDE.md), skill, plugin, tool (app/dashboard), doc
CATALOG=(
  "claude-md|claudemd|drona23/claude-token-efficient|CLAUDE.md universel (-63% de tokens de sortie)"
  "best-practices|doc|shanraisshan/claude-code-best-practice|Recueil de bonnes pratiques Claude Code"
  "tech-debt|skill|ksimback/tech-debt-skill|Audit de dette technique avec citations fichiers/lignes"
  "claude-skills|skill|Jeffallan/claude-skills|Collection de 66 skills full-stack (piocher, pas tout activer)"
  "claude-seo|skill|AgriciDaniel/claude-seo|Skill SEO universelle (audit, contenu, GEO, GSC, GA4)"
  "claude-health|skill|tw93/claude-health|Audit de la santé de ta config Claude Code (/health)"
  "understand-anything|skill|Lum1104/Understand-Anything|Codebase -> graphe de connaissances interactif"
  "code-review-graph|skill|tirth8205/code-review-graph|Graphe local persistant pour reviews économes en tokens"
  "claude-hud|plugin|jarrodwatts/claude-hud|HUD temps réel : contexte, outils, agents, todos"
  "subconscious|plugin|letta-ai/claude-subconscious|Mémoire persistante entre les sessions"
  "codeburn|tool|AgentSeal/codeburn|Dashboard TUI de consommation de tokens (Claude/Codex/Cursor)"
  "claudoscope|tool|cordwainersmith/Claudoscope|App macOS : dashboard temps réel des sessions"
  "claude-replay|tool|es617/claude-replay|Convertit les transcripts de session en replays HTML"
)

STARTER_PACK=(claude-md claude-hud understand-anything)

# --- Helpers ------------------------------------------------------------------
require_git() { command -v git >/dev/null 2>&1 || fail "git est requis. Installe-le d'abord."; }

catalog_lookup() {
  local name="$1" entry
  for entry in "${CATALOG[@]}"; do
    [[ "${entry%%|*}" == "$name" ]] && { echo "$entry"; return 0; }
  done
  return 1
}

entry_field() { echo "$1" | cut -d'|' -f"$2"; }

clone_or_pull() {
  local repo="$1" dest="$2"
  if [[ -d "$dest/.git" ]]; then
    info "Déjà présent, mise à jour : $dest"
    git -C "$dest" pull --ff-only
  else
    mkdir -p "$(dirname "$dest")"
    git clone --depth 1 "https://github.com/$repo.git" "$dest"
  fi
}

# --- Actions par type ---------------------------------------------------------
install_claudemd() {
  local repo="$1" tmp
  tmp="$(mktemp -d)"
  git clone --depth 1 "https://github.com/$repo.git" "$tmp/repo" >/dev/null
  local src=""
  if [[ -f "$tmp/repo/CLAUDE.md" ]]; then
    src="$tmp/repo/CLAUDE.md"
  else
    src="$(find "$tmp/repo" -maxdepth 2 -iname 'CLAUDE.md' | head -n1)"
  fi
  [[ -n "$src" ]] || { rm -rf "$tmp"; fail "CLAUDE.md introuvable dans $repo"; }

  local dest="$CLAUDE_DIR/CLAUDE.md"
  mkdir -p "$CLAUDE_DIR"
  if [[ -f "$dest" ]]; then
    cp "$dest" "$dest.bak.$(date +%Y%m%d%H%M%S)"
    warn "CLAUDE.md existant sauvegardé en $dest.bak.*"
  fi
  cp "$src" "$dest"
  rm -rf "$tmp"
  ok "CLAUDE.md installé globalement : $dest"
  info "Pour un usage par projet, copie-le plutôt à la racine du projet."
}

install_skill() {
  local name="$1" repo="$2"
  clone_or_pull "$repo" "$SKILLS_DIR/$name"
  ok "Skill installée : $SKILLS_DIR/$name"
  info "Claude Code la chargera automatiquement quand le contexte correspondra."
}

install_plugin() {
  local name="$1" repo="$2"
  ok "Ce projet s'installe comme plugin, directement depuis Claude Code :"
  echo
  echo "    ${BOLD}claude${RESET}                       # ouvre Claude Code"
  echo "    ${BOLD}/plugin marketplace add $repo${RESET}"
  echo "    ${BOLD}/plugin install $name${RESET}"
  echo
  info "Si l'installation via marketplace échoue, consulte le README :"
  echo "    https://github.com/$repo#readme"
}

install_tool() {
  local name="$1" repo="$2"
  clone_or_pull "$repo" "$TOOLS_DIR/$name"
  ok "Outil cloné : $TOOLS_DIR/$name"
  info "C'est une application autonome — suis son README pour la lancer :"
  echo "    less $TOOLS_DIR/$name/README.md"
}

install_doc() {
  local name="$1" repo="$2"
  clone_or_pull "$repo" "$TOOLS_DIR/$name"
  ok "Documentation clonée : $TOOLS_DIR/$name"
  info "À lire tranquillement : less $TOOLS_DIR/$name/README.md"
}

# --- Commandes ----------------------------------------------------------------
cmd_list() {
  echo "${BOLD}Outils disponibles :${RESET}"
  echo
  local entry name type desc
  for entry in "${CATALOG[@]}"; do
    name="$(entry_field "$entry" 1)"
    type="$(entry_field "$entry" 2)"
    desc="$(entry_field "$entry" 4)"
    printf "  %s%-20s%s %-9s %s\n" "$BOLD" "$name" "$RESET" "($type)" "$desc"
  done
  echo
  echo "Packs : ${BOLD}starter${RESET} = ${STARTER_PACK[*]}"
  echo
  echo "Exemple : ./claude-tools.sh install tech-debt"
}

cmd_install_one() {
  local name="$1" entry type repo
  entry="$(catalog_lookup "$name")" || fail "Outil inconnu : $name (voir ./claude-tools.sh list)"
  type="$(entry_field "$entry" 2)"
  repo="$(entry_field "$entry" 3)"
  echo "${BOLD}== Installation de $name ==${RESET}"
  case "$type" in
    claudemd) install_claudemd "$repo" ;;
    skill)    install_skill "$name" "$repo" ;;
    plugin)   install_plugin "$name" "$repo" ;;
    tool)     install_tool "$name" "$repo" ;;
    doc)      install_doc "$name" "$repo" ;;
    *)        fail "Type inconnu : $type" ;;
  esac
  echo
}

cmd_install() {
  require_git
  local target="${1:-}"
  [[ -n "$target" ]] || fail "Usage : ./claude-tools.sh install <nom|starter|all>"
  case "$target" in
    starter)
      for n in "${STARTER_PACK[@]}"; do cmd_install_one "$n"; done ;;
    all)
      warn "Installer TOUTES les skills remplit le contexte et peut dégrader Claude."
      warn "Recommandation de l'article : 1 ou 2 skills par projet, selon le besoin."
      read -r -p "Continuer quand même ? [y/N] " confirm
      [[ "$confirm" =~ ^[yY]$ ]] || { info "Annulé."; exit 0; }
      local entry
      for entry in "${CATALOG[@]}"; do cmd_install_one "${entry%%|*}"; done ;;
    *)
      cmd_install_one "$target" ;;
  esac
}

cmd_update() {
  require_git
  local target="${1:-all}" dir updated=0
  for dir in "$SKILLS_DIR"/* "$TOOLS_DIR"/*; do
    [[ -d "$dir/.git" ]] || continue
    local base; base="$(basename "$dir")"
    if [[ "$target" == "all" || "$target" == "$base" ]]; then
      info "Mise à jour de $base..."
      git -C "$dir" pull --ff-only && ok "$base à jour"
      updated=1
    fi
  done
  [[ "$updated" -eq 1 ]] || warn "Rien à mettre à jour pour « $target »."
}

cmd_remove() {
  local name="${1:-}"
  [[ -n "$name" ]] || fail "Usage : ./claude-tools.sh remove <nom>"
  local removed=0
  for dir in "$SKILLS_DIR/$name" "$TOOLS_DIR/$name"; do
    if [[ -d "$dir" ]]; then
      rm -rf "$dir"
      ok "Supprimé : $dir"
      removed=1
    fi
  done
  if [[ "$name" == "claude-md" && -f "$CLAUDE_DIR/CLAUDE.md" ]]; then
    rm -f "$CLAUDE_DIR/CLAUDE.md"
    ok "Supprimé : $CLAUDE_DIR/CLAUDE.md"
    removed=1
  fi
  [[ "$removed" -eq 1 ]] || warn "« $name » n'était pas installé (ou c'est un plugin : /plugin uninstall $name dans Claude Code)."
}

cmd_status() {
  echo "${BOLD}Installé via ce script :${RESET}"
  echo
  [[ -f "$CLAUDE_DIR/CLAUDE.md" ]] && echo "  CLAUDE.md global : $CLAUDE_DIR/CLAUDE.md"
  local dir found=0
  for dir in "$SKILLS_DIR"/* "$TOOLS_DIR"/*; do
    [[ -d "$dir" ]] || continue
    echo "  $(basename "$(dirname "$dir")")/$(basename "$dir")"
    found=1
  done
  [[ "$found" -eq 1 || -f "$CLAUDE_DIR/CLAUDE.md" ]] || echo "  (rien pour l'instant)"
  echo
  info "Les plugins (claude-hud, subconscious) se vérifient dans Claude Code : /plugin"
}

# --- Main ---------------------------------------------------------------------
case "${1:-}" in
  list)    cmd_list ;;
  install) shift; cmd_install "${1:-}" ;;
  update)  shift; cmd_update "${1:-all}" ;;
  remove)  shift; cmd_remove "${1:-}" ;;
  status)  cmd_status ;;
  *)
    echo "${BOLD}claude-tools.sh${RESET} — gestionnaire des skills & plugins Claude Code (top 13 de camilleroux.com)"
    echo
    echo "Commandes :"
    echo "  list                 Liste les outils disponibles"
    echo "  install <nom>        Installe un outil (ou 'starter', ou 'all')"
    echo "  update [nom|all]     Met à jour via git pull"
    echo "  remove <nom>         Désinstalle"
    echo "  status               Affiche ce qui est installé"
    ;;
esac
