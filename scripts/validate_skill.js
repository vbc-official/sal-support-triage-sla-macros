#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
