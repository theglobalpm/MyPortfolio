---
title: Performance Management Module
order: 1
status: in-progress
reviewed: true
summary: >-
  A single, trusted view of revenue, collections, sign-ups and churn — with
  agreed thresholds — so management can act on performance for Sales Team 
domain: Performance intelligence
organisation: Zeraki
role: >-
  Product Manager — owner of discovery, requirements, Quality Assurance,
  Stakeholder Management, Training and prioritisation
timeframe: August 2026 - December 2026
shortTitle: Performance Management
focus:
  - Revenue performance
  - Collections
  - Sign-ups
  - Customer churn
  - Metrics & thresholds
  - Management decision-making
  - Requirements & prioritisation
contribution:
  personal:
    - >-
      Wrote the PRD, user stories and acceptance criteria; owned backlog
      prioritisation.
    - "Led UAT and end-to-end discovery process "
metrics:
  - value: "50%"
    label: Fewer people keeping personal trackers, within two terms of cut-over
    kind: target
  - value: "75%"
    label: Fewer disputes raised after the period lock
    kind: target
  - value: "100%"
    label: Termly reviews run in Flow, not Excel, in the first term after cut-over
    kind: target
  - value: "0%"
    label: PIP, promotion or commission decisions reopened because a locked figure changed
    kind: target
---
## Project overview

Every term, Relationship Managers (RMs) are scored on collections, sign-ups and 3X revenue. That cumulative score decides PIPs, promotions and commission. RMs use Flow every day to run their accounts, and the Performance Module is meant to show them how they're doing. This discovery set out to understand why nobody relies on the module, and what it would take for one performance figure to be trusted by the person being judged and by the people judging them.

## Problem

**RMs and their managers can't see where they stand against target during the term, and can't explain or defend the score they're judged on at the end of it.** No metric has an agreed definition. Attribution rules are implicit. Figures change without notice. So the same work produces different numbers in Flow, Power BI and people's personal trackers.

This matters because the numbers decide people's careers. When a score drops from 80% to 60% the day before a review, any PIP or promotion built on it can't be defended. People stop managing their performance and start disputing it.

- **Who's affected:** RMs judged on these numbers; managers who coach and review against them; the data team that fixes errors after the fact; and leadership, HR and Finance, who make people decisions from them.
- **What it costs:** 46 performance tickets in 10 months. Reviews re-run twice in one term. Commission calculated twice. Every RM in our sample keeps a personal tracker as their own evidence.
- **Why now:** Power BI is being retired, which leaves Flow as the only source. If the definitions aren't fixed first, the distrust moves to Flow too, and there will be no second tool to check figures against.

## Discovery and research

- **Ticket analysis:** I grouped issue-tracker reports by underlying cause.
- **8 interviews:** 6 Sales, 1 manager and the data team, each using a guide whose questions were tied to six hypotheses I could prove wrong.
- **Usability sessions** on the current module.
- **Power BI inventory** with the data team: which reports exist, who uses them, and what feeds them.
- **Assumption log:** 24 business assumptions behind the replacement decision, ranked by impact and evidence.

**Key finding:** Every RM and manager in the usability sessions found collections against target without help, and then said they didn't trust it. The problem was never a missing dashboard. Nobody could say how a score was calculated or which number was final.

## What I learned

- **Trust depends on the metric, not the tool.** One RM trusts Flow for 3X and Power BI for collections. Another trusts only their own tracker.
- **The errors are systematic.** Salvaged schools, ZF sign-ups, transferred accounts and Bulk SMS revenue get miscounted every term, because no rule covers them.
- **"Real-time" wasn't the real ask.** The delay users complained about is a collections confirmation step that takes up to 7 days. The 24-hour refresh isn't the cause.
- **Errors are found too late.** Corrections go by screenshot to a manager and then to the data team, mostly at term end, and many are never made.

## My role

I led the discovery, working with the product designer and tech lead. I framed the problem, and wrote the discovery brief and the hypotheses I'd test it against. I ran the interviews and usability sessions, built the assumption log, synthesised the findings, made the prioritisation recommendation, and drafted the PRD. The data team owned the Power BI inventory and the metric logic.

## Product strategy

I treated the work as **a migration of trust, not of dashboards.** If Flow copies Power BI's logic before the definitions are agreed, it inherits Power BI's distrust. And once Power BI is retired, there's nothing left to check against. So I recommended no solution design until the metric definitions and attribution rules were signed off.

## Scope and prioritisation

| Priority | Item | Why |
| --------------- | ----------------------------------------------------------------- | --------------------------------------------------------- |
| Must | One governed definition for each metric | Root cause of the disagreement between Flow and Power BI |
| Must | Change control and period lock | Protects PIP and promotion decisions |
| Must | Attribution rules for transfers, salvaged schools and ZF sign-ups | The errors users cite most often |
| Must | Controlled Power BI retirement | Every report gets a decision: rebuild, redesign or retire |
| Should | Drill-through to the schools behind each figure | The main reason people keep trackers |
| Should | In-term cumulative score against target and the PIP threshold | Lets people course-correct before the term ends |
| Should | Dispute path inside Flow | Moves error detection earlier in the term |
| Could | Manager coaching view (Bitrix activity) | Promising, but only one manager raised it |
| Won't (for now) | Full Power BI parity, sub-24-hour refresh | Not evidenced as needs |

Peer visibility, meaning whether people can see colleagues' performance, is an HR policy decision, not a design decision.

## Proposed solution direction

- Show every figure with its formula and the schools behind it.
- Label each figure **confirmed**, **pending** or **disputed**, with the last refresh time.
- Lock each period, and keep a visible history of every change.
- Make the same calculation serve weekly monitoring and the end-of-term review, so there's **one number in both modes**.

### Prototype screens

*Screens from the V1 manager prototype.*

![Manager overview for Term 3 2026: region overall score, sales revenue, collections, sign-ups, CoA, CoR, upcoming and overdue invoices, and weekly 3X revenue per relationship manager against target](/images/performance-management/manager-overview.webp "Manager overview: term-to-date score for each metric against target, invoices due, and each RM's weekly 3X revenue against their target line.")

![Weekly collections chart showing confirmed and unconfirmed collections per week against the weekly target and the amount needed per week, with this week's schools due and term-to-date progress](/images/performance-management/weekly-collections.webp "By week: confirmed vs unconfirmed collections against the weekly target and what's needed per week, plus this week's schools due and term-so-far progress.")

## Validation plan

- Reconcile Flow *and* Power BI against source data for 2–3 periods, rather than against each other.
- Run both tools in parallel for one full term, and classify every difference as definitional, attribution, latency or defect.
- In usability tests, check that users can read a named figure and the rule behind it without help, and can tell "pending" from "missing".

## Target outcomes (not yet measured)

- Half as many people keeping personal trackers within two terms of cut-over.
- 75% fewer disputes raised after the period lock.
- Every termly review in the first term after cut-over run in Flow, not Excel.
- No PIP, promotion or commission decision reopened because a locked figure changed.

## Gaps

I didn't interview Finance or leadership, and spoke to only one manager. Their needs are still assumptions, and they'll be tested before anyone designs the Regional and Review view. No one currently owns metric definitions. Naming a sponsor is the first gate before build.

## Lessons learned

- The riskiest assumptions were decisions, not software: who owns a definition, and which attribution rules Finance accepts.
- Ask what the user is trying to *verify*. Often "export" and "real-time" really meant "let me check this against my own records".
- Saying who you didn't talk to makes the findings more credible, not less.