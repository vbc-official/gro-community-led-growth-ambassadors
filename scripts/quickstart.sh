#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="348"
SKILL_SLUG="gro-community-led-growth-ambassadors"
REPO_URL="https://github.com/vbc-official/gro-community-led-growth-ambassadors.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Power User & NPS Data" "Users with top 10% product usage, 9-10 NPS scores, or active community forum/social participation."
  printf '  - %s: %s\n' "Program Budget & Perks" "Available perks (free pro/team licenses, beta access, event invites, rev-share, exclusive merch)."
  printf '  - %s: %s\n' "Target Outcomes" "Primary goals (peer support deflection, UGC/case studies, campus/city events, or referral signups)."
  printf '  - %s: %s\n' "Community Platform & Attribution" "Hosting platform (Slack, Discord, Circle) and referral/UTM tracking mechanism."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Power-user identification query and initial 30-person invite list."
  printf '%s\n' "2. [ ] Ambassador tier & perks structure with clear Terms of Participation."
  printf '%s\n' "3. [ ] Onboarding welcome kit and monthly mission calendar."
  printf '%s\n' "4. [ ] Program KPI tracker (referrals, UGC, community deflection, active rate)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
