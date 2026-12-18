#!/usr/bin/env python3
"""Python runner and input validator for sal-support-triage-sla-macros."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "369",
  "slug": "sal-support-triage-sla-macros",
  "title": "Support Ticket Triage, SLA Tiers, and Empathetic Response Macros",
  "description": "Establishes clear support ticket severity definitions, tiered SLA response/resolution targets, escalation paths, and empathetic, jargon-free response macros.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Customer Tier & SLA Matrix",
      "detail": "Contractual SLA commitments by plan (Enterprise, Pro, Standard) and business hours."
    },
    {
      "field": "Severity Definitions",
      "detail": "Objective criteria separating P1 (Outage), P2 (Degraded), P3 (Minor), and P4 (Question)."
    },
    {
      "field": "Escalation Routing Map",
      "detail": "On-call engineering, Tier 2 support, and CSM notification triggers."
    },
    {
      "field": "Top 20 Ticket Categories",
      "detail": "Most frequent recurring issues and current average resolution times."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Standardize P1-P4 Severity Definitions",
      "actions": [
        "Define P1 (Complete production outage/security breach), P2 (Major feature broken with no workaround), P3 (Partial issue with workaround), and P4 (General question/feature request).",
        "Train agents to upgrade or downgrade customer-selected priority objectively with a polite explanation."
      ]
    },
    {
      "stepTitle": "Set First Response and Update Cadence SLAs",
      "actions": [
        "Configure queue routing and countdown timers for First Response Time (FRT) by plan tier and severity.",
        "Enforce ongoing update cadences (e.g., every 60 minutes for P1, every 4 hours for P2) even while engineering investigates."
      ]
    },
    {
      "stepTitle": "Build Modular, Empathetic Response Macros",
      "actions": [
        "Structure every macro with: 1. Empathy/Context Confirmation, 2. Direct Answer or Next Action, 3. Exact Timeline/Expectation.",
        "Add mandatory personalization tokens and `[VERIFY SPECIFIC DETAIL]` prompts so agents read the ticket carefully."
      ]
    },
    {
      "stepTitle": "Define Crisp Tier 1 -> Engineering Escalation Packets",
      "actions": [
        "Require reproduction steps, tenant/user ID, timestamps, HAR/console logs, and expected vs. actual behavior before escalating.",
        "Notify the account's CSM automatically on any P1 ticket or P2 ticket open > 24 hours."
      ]
    },
    {
      "stepTitle": "Audit SLA Compliance and CSAT Weekly",
      "actions": [
        "Track FRT compliance %, median resolution time, reopen rate, and ticket CSAT by category.",
        "Convert top P4 how-to tickets into Help Center articles and product UX fixes monthly."
      ]
    }
  ],
  "rules": [
    "Sample Enterprise SLA Targets: P1 FRT <= 15 min (24/7), P2 FRT <= 1 hr, P3 FRT <= 4 business hrs, P4 FRT <= 8 business hrs.",
    "Escalation Gate: Zero engineering escalations accepted without reproduction steps, affected IDs, and logs.",
    "Ticket Reopen Rate Ceiling: Keep <= 8% by verifying resolution clearly before closing."
  ],
  "pitfalls": [
    "Sending robotic 'Thank you for contacting support, your ticket is important to us' auto-replies that count as SLA responses while solving nothing.",
    "Leaving customers in the dark for 2 days while waiting on an engineering bug fix.",
    "Closing tickets immediately upon replying without giving the customer a chance to confirm the fix worked."
  ],
  "checklist": [
    "P1-P4 severity classification matrix with clear examples and escalation owners.",
    "Tiered SLA response and ongoing update cadence table.",
    "Top 15 modular, empathetic response macros with personalization prompts.",
    "Weekly support operations dashboard (FRT, Resolution Time, Reopen Rate, CSAT)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
