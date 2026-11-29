---
slug: performance-management
order: 1
title: Performance Management Module
shortTitle: Performance Management
status: in-progress
reviewed: false
domain: Performance intelligence
organisation: Zeraki
role: Product Manager — owner of discovery, requirements and prioritisation
timeframe: REPLACE — e.g. 2025
summary: A single, trusted view of revenue, collections, sign-ups and churn — with agreed thresholds — so management can act on performance instead of reconciling spreadsheets.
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
    - Ran discovery with leadership, finance and sales to agree which decisions the module must support.
    - Defined the KPI dictionary — every metric's formula, source, owner and refresh rule.
    - Designed the threshold model (on-track / at-risk / off-track) and its business rules.
    - Wrote the PRD, user stories and acceptance criteria; owned backlog prioritisation.
    - Led UAT and reconciled module figures against finance's source reports.
  team:
    - Engineering built data pipelines, APIs and the dashboard UI.
    - Finance and sales operations validated definitions and test data.
    - Leadership approved targets and thresholds.
metrics:
  - label: Core KPIs with one agreed definition
    value: REPLACE
    kind: target
  - label: Time to prepare the monthly performance review
    value: REPLACE
    kind: target
---

## Project overview

The Performance Management Module gives leadership and team leads one place to see how the business is performing against target — revenue, collections, new sign-ups and churn — broken down by team, region and period. Each metric carries an agreed threshold, so the view answers *"where do we need to act?"* rather than just *"what are the numbers?"*.

## Business context

Performance data lived in several places: the billing system, CRM exports and spreadsheets maintained by individual teams. Monthly reviews began with reconciling numbers rather than discussing them, and different teams quoted different figures for the same metric. As the business grew, the cost of that ambiguity — slow decisions and disputed targets — grew with it.

## Problem definition

> Managers cannot quickly and confidently tell whether the business is on track, because performance metrics are scattered, inconsistently defined and only available after manual consolidation.

Who is affected: leadership preparing reviews, team leads managing targets, and finance fielding reconciliation requests.

What it costs: hours of manual consolidation each cycle, delayed intervention on under-performing areas, and low trust in reported numbers.

## Discovery and research

- **Stakeholder interviews** with leadership, finance, sales and customer success to list the decisions each group makes and the data each decision needs.
- **Report audit** of existing spreadsheets and exports to find where definitions diverged — for example, whether "revenue" meant invoiced or collected.
- **Workflow mapping** of the monthly review cycle, from data pull to decision.
- **Data-source assessment** with engineering to confirm which system is the source of truth for each metric.

The key finding: the problem was not a missing dashboard but missing *agreement*. A visual layer on top of inconsistent definitions would have automated the confusion.

## Product objectives

1. One agreed definition for every core metric, documented and visible in the product.
2. Performance visible by period, team and region without manual consolidation.
3. Clear thresholds that flag at-risk and off-track performance automatically.
4. Figures that reconcile with finance's source reports.

## My role and ownership

I owned the module from discovery through release: problem framing, the KPI dictionary, the threshold model, the PRD and the backlog. I chaired the definition workshops, made prioritisation calls with leadership, and ran UAT. The contribution panel above separates my work from the engineering, finance and leadership contributions.

## Product strategy

**Definitions first, visuals second.** The first release concentrated on four metrics that leadership reviewed every month, each with a signed-off definition, rather than a broad dashboard of loosely defined numbers. Trust in a few numbers earns the right to add more.

## Scope and prioritisation

| Priority | In scope | Rationale |
|---|---|---|
| Must | Revenue, collections, sign-ups, churn | Reviewed monthly by leadership |
| Must | Thresholds and status flags | Turns data into decisions |
| Should | Team and region drill-down | Needed for accountability |
| Could | Trend forecasting | Valuable, but needs stable history first |
| Won't (V1) | Individual performance scoring | Sensitive; needs HR policy first |

## Solution design

- **KPI dictionary** surfaced in the UI: hover any metric to see its formula, source and owner.
- **Overview** showing each core metric against target with an on-track / at-risk / off-track status.
- **Drill-down** by period, team and region, keeping the same definitions at every level.
- **Threshold configuration** so targets can change without engineering work.
- **Period comparison** (month-on-month, year-on-year) for trend context.

## Business rules and edge cases

- Revenue is reported as both *invoiced* and *collected*, never blended.
- A customer counts as churned only after the defined grace period following non-renewal.
- Backdated payments update the period they belong to and are flagged in the audit view.
- Threshold changes apply from the date of change; history keeps the threshold that applied at the time.
- Where source data is incomplete for a period, the period is marked provisional rather than shown as final.

## Stakeholder collaboration

Definition workshops brought finance and sales together to settle disputed metrics, with leadership as the final decision-maker. Disagreements were recorded with the decision and its rationale, so they did not resurface in later reviews.

## Execution and delivery

Delivered in iterations: definitions and data model first, then the overview, then drill-downs. Each sprint ended with a review against real data. Dependencies on billing and CRM data quality were tracked as explicit risks with named owners.

## Testing and validation

- Reconciliation tests comparing module figures against finance's reports for the same periods.
- Edge-case test data for partial payments, backdated transactions and mid-period plan changes.
- UAT with team leads using their own targets before wider rollout.

## Outcomes and measurable impact

*Validated outcomes will be published here once confirmed.* Measures being tracked:

- Time taken to prepare the monthly performance review.
- Number of metric-definition disputes raised in review meetings.
- Share of leadership reviews run directly from the module.
- Reconciliation variance between the module and finance reports.

## Lessons learned

- Agreeing definitions is product work, not a prerequisite to it — and it takes longer than building the UI.
- Showing the formula next to the number does more for trust than any amount of visual polish.
- Provisional data should look provisional; presenting incomplete numbers as final erodes confidence quickly.
