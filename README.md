# Support Ticket Triage, SLA Tiers, and Empathetic Response Macros (Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-support-triage-sla-macros` | **License:** MIT

- **EN:** Establishes clear support ticket severity definitions, tiered SLA response/resolution targets, escalation paths, and empathetic, jargon-free response macros.
- **VI:** **Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm** - Thiết lập tiêu chuẩn phân cấp mức độ nghiêm trọng của ticket, mục tiêu SLA phản hồi và xử lý theo tầng, luồng leo thang cùng bộ mẫu câu trả lời thấu cảm, dễ hiểu.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Support Ticket Triage, SLA Tiers, and Empathetic Response Macros** (**Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Scaling a customer support queue where urgent outages get buried under routine how-to questions.
- Defining contractual SLA commitments and internal operational targets (First Response Time, Resolution Time).
- Training support agents to write fast, accurate, empathetic replies without sounding robotic.

**Sample Prompts (EN / VI):**
- *"Use `sal-support-triage-sla-macros` to execute Support Ticket Triage, SLA Tiers, and Empathetic Response Macros for my current project."*
- *"Áp dụng skill `sal-support-triage-sla-macros` (Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Support Ticket Triage, SLA Tiers, and Empathetic Response Macros."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Triage by business impact and urgency, not by whoever shouted loudest or arrived first.
- Acknowledge frustration and confirm next steps immediately on high-severity tickets, even before a root fix is ready.
- Macros are starting structures to personalize, never copy-paste walls of text that ignore what the user actually asked.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Tier & SLA Matrix** | Contractual SLA commitments by plan (Enterprise, Pro, Standard) and business hours. |
| **Severity Definitions** | Objective criteria separating P1 (Outage), P2 (Degraded), P3 (Minor), and P4 (Question). |
| **Escalation Routing Map** | On-call engineering, Tier 2 support, and CSM notification triggers. |
| **Top 20 Ticket Categories** | Most frequent recurring issues and current average resolution times. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Customer Tier & SLA Matrix": "<Contractual SLA commitments by plan (Enterprise,>",
  "Severity Definitions": "<Objective criteria separating P1 (Outage), P2 (D>",
  "Escalation Routing Map": "<On-call engineering, Tier 2 support, and CSM not>",
  "Top 20 Ticket Categories": "<Most frequent recurring issues and current avera>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Standardize P1-P4 Severity Definitions
  - Define P1 (Complete production outage/security breach), P2 (Major feature broken with no workaround), P3 (Partial issue with workaround), and P4 (General question/feature request).
  - Train agents to upgrade or downgrade customer-selected priority objectively with a polite explanation.

### Step 2: Set First Response and Update Cadence SLAs
  - Configure queue routing and countdown timers for First Response Time (FRT) by plan tier and severity.
  - Enforce ongoing update cadences (e.g., every 60 minutes for P1, every 4 hours for P2) even while engineering investigates.

### Step 3: Build Modular, Empathetic Response Macros
  - Structure every macro with: 1. Empathy/Context Confirmation, 2. Direct Answer or Next Action, 3. Exact Timeline/Expectation.
  - Add mandatory personalization tokens and `[VERIFY SPECIFIC DETAIL]` prompts so agents read the ticket carefully.

### Step 4: Define Crisp Tier 1 -> Engineering Escalation Packets
  - Require reproduction steps, tenant/user ID, timestamps, HAR/console logs, and expected vs. actual behavior before escalating.
  - Notify the account's CSM automatically on any P1 ticket or P2 ticket open > 24 hours.

### Step 5: Audit SLA Compliance and CSAT Weekly
  - Track FRT compliance %, median resolution time, reopen rate, and ticket CSAT by category.
  - Convert top P4 how-to tickets into Help Center articles and product UX fixes monthly.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Sample Enterprise SLA Targets: P1 FRT <= 15 min (24/7), P2 FRT <= 1 hr, P3 FRT <= 4 business hrs, P4 FRT <= 8 business hrs.
- Escalation Gate: Zero engineering escalations accepted without reproduction steps, affected IDs, and logs.
- Ticket Reopen Rate Ceiling: Keep <= 8% by verifying resolution clearly before closing.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Sending robotic 'Thank you for contacting support, your ticket is important to us' auto-replies that count as SLA responses while solving nothing.
- [!] Leaving customers in the dark for 2 days while waiting on an engineering bug fix.
- [!] Closing tickets immediately upon replying without giving the customer a chance to confirm the fix worked.

### Verification Checklist
- [ ] P1-P4 severity classification matrix with clear examples and escalation owners.
- [ ] Tiered SLA response and ongoing update cadence table.
- [ ] Top 15 modular, empathetic response macros with personalization prompts.
- [ ] Weekly support operations dashboard (FRT, Resolution Time, Reopen Rate, CSAT).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-support-triage-sla-macros.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-support-triage-sla-macros` (Windows) or `~/.gemini/config/plugins/sal-support-triage-sla-macros` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-support-triage-sla-macros/` into `.agents/skills/sal-support-triage-sla-macros` or `.claude/skills/sal-support-triage-sla-macros`.

### Repository Layout / Cấu trúc tệp
```text
sal-support-triage-sla-macros/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-support-triage-sla-macros/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
