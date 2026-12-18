#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="312"
SKILL_SLUG="seo-landing-page-copy-pas-aida"
REPO_URL="https://github.com/vbc-official/seo-landing-page-copy-pas-aida.git"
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
  printf '  - %s: %s\n' "Product & Offer Details" "Core product capability, pricing/trial structure, setup time, and primary conversion goal (demo, signup, purchase)."
  printf '  - %s: %s\n' "Target Persona & Awareness Level" "Buyer role, top 3 pains, current workaround/status quo, and whether traffic is cold, problem-aware, or solution-aware."
  printf '  - %s: %s\n' "Proof & Differentiators" "Customer metrics, case study quotes, security badges, integrations, and what competitors fail to do."
  printf '  - %s: %s\n' "Traffic Source Context" "Whether visitors arrive from organic search, Google Ads, LinkedIn Ads, or outbound email."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Section-by-section landing page copy deck (Hero, Problem, Mechanism, Features, Proof, FAQ, Final CTA)."
  printf '%s\n' "2. [ ] 2-3 alternative H1/subheadline variants for A/B testing."
  printf '%s\n' "3. [ ] Visual direction notes specifying what screenshot, diagram, or metric accompanies each block."
  printf '%s\n' "4. [ ] 5-second clarity and objection-coverage verification checklist."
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
