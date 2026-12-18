import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
