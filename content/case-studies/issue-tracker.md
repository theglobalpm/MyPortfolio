---
slug: issue-tracker
order: 4
title: Issue Tracker & Incident Management
shortTitle: Issue Tracker
status: released
reviewed: false
domain: Enterprise platforms
organisation: Zeraki
role: Product Manager — workflow design, SLA rules and rollout
timeframe: REPLACE — e.g. 2025
summary: A structured way to report, classify, assign, escalate and resolve issues — with SLAs and states that reflect how fixes actually reach production, so nothing closes until it is verified.
focus:
  - Issue reporting
  - Categorisation
  - Severity classification
  - Ownership & assignment
  - Escalation workflows
  - SLA tracking
  - Resolution management
  - Reopening & deployment states
contribution:
  personal:
    - Mapped how issues travelled from customers and staff to engineering and back.
    - Designed the severity model, SLA rules and escalation paths.
    - Defined the workflow states, including deployment-related and reopen states.
    - Wrote requirements and acceptance criteria; led rollout and training.
  team:
    - Engineering built the tracker, notifications and SLA timers.
    - Support and operations teams validated categories and severities.
    - Engineering leads agreed SLA commitments and escalation contacts.
metrics:
  - label: Critical issues acknowledged within SLA
    value: REPLACE
    kind: target
  - label: Issues reopened after closure
    value: REPLACE
    kind: target
---

## Project overview

An Issue Tracker and Incident Management workflow that gives every reported problem an owner, a severity, an SLA and a clear path to resolution. Its states reflect how fixes actually reach users — through development, testing and deployment — so an issue is not marked resolved simply because code was written.

## Business context

Issues arrived through chat messages, calls and emails. Severity was decided by whoever shouted loudest, ownership was unclear, and issues were often closed when a developer finished a fix — before it was tested or deployed. Customers and internal teams had little visibility of progress.

## Problem definition

> Issues are lost, mis-prioritised or closed prematurely because there is no single intake, no shared definition of severity and no workflow that reflects verification and deployment.

## Discovery and research

- **Intake audit** of where issues were reported and how many lacked an owner.
- **Interviews** with support, operations, engineering and QA on hand-offs and pain points.
- **Reopen analysis** — reviewing issues that came back after being declared fixed.
- **SLA expectations** gathered from customer-facing teams and validated with engineering capacity.

Many "recurring" issues were never truly resolved: they had been closed at "fixed in code", not "verified in production".

## Product objectives

1. One intake for all issues with mandatory core information.
2. A shared severity model with SLA commitments per level.
3. Clear ownership at every stage.
4. Workflow states that separate *fixed*, *verified* and *deployed*.
5. Visibility of status for the person who raised the issue.

## My role and ownership

I owned the workflow and rules: severity definitions, SLA policy, escalation paths and the state model. I wrote the requirements, ran the rollout and trained teams on reporting standards.

## Product strategy

**Make the right path the easy path.** Structured intake and automatic SLA timers were prioritised over reporting dashboards, because clean data at intake makes every downstream view trustworthy.

## Scope and prioritisation

| Priority | Scope | Rationale |
|---|---|---|
| Must | Structured reporting form | Clean data at the source |
| Must | Severity model and SLA timers | Consistent prioritisation |
| Must | Verification and deployment states | Stops premature closure |
| Should | Escalation rules and notifications | SLA breaches surface early |
| Should | Reporter status visibility | Fewer "any update?" messages |
| Later | Integration with external engineering tools | After workflow stabilises |

## Solution design

**Workflow states:**
New → Triaged → Assigned → In progress → Fixed (awaiting test) → In testing → Ready for deployment → Deployed → Resolved → Closed, with **Reopened** available from Resolved and Closed.

- **Reporting:** category, affected product, environment, steps to reproduce, expected vs actual result and evidence.
- **Severity:** Critical, High, Medium, Low — each with a definition and examples.
- **SLA tracking:** acknowledgement and resolution timers per severity, paused only in defined waiting states.
- **Escalation:** automatic notification to the next level when an SLA threshold is approached or breached.
- **Resolution:** closing requires a resolution note and verification evidence.

## Business rules and edge cases

- A developer's "fixed" does not resolve an issue; it moves it to testing.
- A failed test returns the issue to In progress and records the failure.
- An issue reopened after closure keeps its history and its reopen count.
- Severity changes require a reason and are logged.
- SLA clocks pause only while waiting on the reporter, not while waiting on internal teams.
- Duplicates are linked to a primary issue rather than closed silently.

## Stakeholder collaboration

Severity definitions were agreed in a joint session with support, engineering and leadership, with real past incidents as calibration examples. Engineering leads committed to SLAs they could meet, rather than SLAs that looked good on paper.

## Execution and delivery

Rolled out in stages: intake and severity first, SLA timers and escalation next, then the deployment-aware states. Teams were trained with short guides on what a good issue report contains.

## Testing and validation

- Workflow tests for every state transition, including invalid ones.
- SLA timer tests across business hours, pauses and escalations.
- A pilot with one team before company-wide rollout.

## Outcomes and measurable impact

*Validated outcomes will be published here once confirmed.* Measures being tracked:

- Share of issues acknowledged and resolved within SLA, by severity.
- Reopen rate after closure.
- Issues missing an owner.
- Follow-up messages to engineering asking for status.

## Lessons learned

- "Done" needs a definition the whole organisation shares; the state model became that definition.
- Severity calibrated against real incidents is adopted; severity written in the abstract is ignored.
- SLAs that engineering helped set were defended by engineering.
