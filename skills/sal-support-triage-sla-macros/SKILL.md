---
name: sal-support-triage-sla-macros
description: >-
  Use when: Scaling a customer support queue where urgent outages get buried under routine how-to questions. Establishes clear support ticket severity definitions, tiered SLA response/resolution targets, escalation paths, and empathetic, jargon-free response macros. Produces: P1-P4 severity classification matrix with clear examples and escalation owners. | Kích hoạt khi cần: Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm - Thiết lập tiêu chuẩn phân cấp mức độ nghiêm trọng của ticket, mục tiêu SLA phản hồi và xử lý theo tầng, luồng leo thang cùng bộ mẫu câu trả lời thấu cảm, dễ hiểu..
---

# Support Ticket Triage, SLA Tiers, and Empathetic Response Macros (Phân loại yêu cầu hỗ trợ, phân tầng SLA và mẫu phản hồi thấu cảm)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-support-triage-sla-macros`
> **VI Summary:** Thiết lập tiêu chuẩn phân cấp mức độ nghiêm trọng của ticket, mục tiêu SLA phản hồi và xử lý theo tầng, luồng leo thang cùng bộ mẫu câu trả lời thấu cảm, dễ hiểu.

## 1. When to Use / Khi nào kích hoạt
- Scaling a customer support queue where urgent outages get buried under routine how-to questions.
- Defining contractual SLA commitments and internal operational targets (First Response Time, Resolution Time).
- Training support agents to write fast, accurate, empathetic replies without sounding robotic.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Triage by business impact and urgency, not by whoever shouted loudest or arrived first.
- Acknowledge frustration and confirm next steps immediately on high-severity tickets, even before a root fix is ready.
- Macros are starting structures to personalize, never copy-paste walls of text that ignore what the user actually asked.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Tier & SLA Matrix** | Contractual SLA commitments by plan (Enterprise, Pro, Standard) and business hours. |
| **Severity Definitions** | Objective criteria separating P1 (Outage), P2 (Degraded), P3 (Minor), and P4 (Question). |
| **Escalation Routing Map** | On-call engineering, Tier 2 support, and CSM notification triggers. |
| **Top 20 Ticket Categories** | Most frequent recurring issues and current average resolution times. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Sample Enterprise SLA Targets: P1 FRT <= 15 min (24/7), P2 FRT <= 1 hr, P3 FRT <= 4 business hrs, P4 FRT <= 8 business hrs.
- Escalation Gate: Zero engineering escalations accepted without reproduction steps, affected IDs, and logs.
- Ticket Reopen Rate Ceiling: Keep <= 8% by verifying resolution clearly before closing.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Sending robotic 'Thank you for contacting support, your ticket is important to us' auto-replies that count as SLA responses while solving nothing.
- [!] Leaving customers in the dark for 2 days while waiting on an engineering bug fix.
- [!] Closing tickets immediately upon replying without giving the customer a chance to confirm the fix worked.

### Verification Checklist
- [ ] P1-P4 severity classification matrix with clear examples and escalation owners.
- [ ] Tiered SLA response and ongoing update cadence table.
- [ ] Top 15 modular, empathetic response macros with personalization prompts.
- [ ] Weekly support operations dashboard (FRT, Resolution Time, Reopen Rate, CSAT).
