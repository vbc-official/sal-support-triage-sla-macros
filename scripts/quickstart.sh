#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="369"
SKILL_SLUG="sal-support-triage-sla-macros"
REPO_URL="https://github.com/vbc-official/sal-support-triage-sla-macros.git"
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
  printf '  - %s: %s\n' "Customer Tier & SLA Matrix" "Contractual SLA commitments by plan (Enterprise, Pro, Standard) and business hours."
  printf '  - %s: %s\n' "Severity Definitions" "Objective criteria separating P1 (Outage), P2 (Degraded), P3 (Minor), and P4 (Question)."
  printf '  - %s: %s\n' "Escalation Routing Map" "On-call engineering, Tier 2 support, and CSM notification triggers."
  printf '  - %s: %s\n' "Top 20 Ticket Categories" "Most frequent recurring issues and current average resolution times."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] P1-P4 severity classification matrix with clear examples and escalation owners."
  printf '%s\n' "2. [ ] Tiered SLA response and ongoing update cadence table."
  printf '%s\n' "3. [ ] Top 15 modular, empathetic response macros with personalization prompts."
  printf '%s\n' "4. [ ] Weekly support operations dashboard (FRT, Resolution Time, Reopen Rate, CSAT)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Standardize P1-P4 Severity Definitions"
  printf '   - %s\n' "Define P1 (Complete production outage/security breach), P2 (Major feature broken with no workaround), P3 (Partial issue with workaround), and P4 (General question/feature request)."
  printf '   - %s\n' "Train agents to upgrade or downgrade customer-selected priority objectively with a polite explanation."
  printf '%s\n' "2. Set First Response and Update Cadence SLAs"
  printf '   - %s\n' "Configure queue routing and countdown timers for First Response Time (FRT) by plan tier and severity."
  printf '   - %s\n' "Enforce ongoing update cadences (e.g., every 60 minutes for P1, every 4 hours for P2) even while engineering investigates."
  printf '%s\n' "3. Build Modular, Empathetic Response Macros"
  printf '   - %s\n' "Structure every macro with: 1. Empathy/Context Confirmation, 2. Direct Answer or Next Action, 3. Exact Timeline/Expectation."
  printf '   - %s\n' "Add mandatory personalization tokens and `[VERIFY SPECIFIC DETAIL]` prompts so agents read the ticket carefully."
  printf '%s\n' "4. Define Crisp Tier 1 -> Engineering Escalation Packets"
  printf '   - %s\n' "Require reproduction steps, tenant/user ID, timestamps, HAR/console logs, and expected vs. actual behavior before escalating."
  printf '   - %s\n' "Notify the account's CSM automatically on any P1 ticket or P2 ticket open > 24 hours."
  printf '%s\n' "5. Audit SLA Compliance and CSAT Weekly"
  printf '   - %s\n' "Track FRT compliance %, median resolution time, reopen rate, and ticket CSAT by category."
  printf '   - %s\n' "Convert top P4 how-to tickets into Help Center articles and product UX fixes monthly."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Sample Enterprise SLA Targets: P1 FRT <= 15 min (24/7), P2 FRT <= 1 hr, P3 FRT <= 4 business hrs, P4 FRT <= 8 business hrs."
  printf '  * %s\n' "Escalation Gate: Zero engineering escalations accepted without reproduction steps, affected IDs, and logs."
  printf '  * %s\n' "Ticket Reopen Rate Ceiling: Keep <= 8% by verifying resolution clearly before closing."
    ;;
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
