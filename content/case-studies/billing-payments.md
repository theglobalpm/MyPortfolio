---
slug: billing-payments
order: 2
title: Billing & Payments Architecture
shortTitle: Billing & Payments
status: released
reviewed: false
domain: Financial platforms
organisation: Zeraki
role: Product Manager — billing architecture, business rules and delivery
timeframe: REPLACE — e.g. 2024 – 2025
summary: Restructuring how invoices are generated, payments allocated and accounts reconciled — so every shilling billed can be traced to a subscription and every payment to an invoice.
focus:
  - Billing architecture
  - Invoice generation
  - Subscription management
  - Payment allocation
  - Reconciliation
  - Trial management
  - Premium pricing
  - Revenue leakage prevention
  - Financial business rules
contribution:
  personal:
    - Mapped the end-to-end quote-to-cash flow and identified where revenue was leaking.
    - Defined the billing domain model — customer, subscription, invoice, payment, allocation.
    - Wrote the financial business rules for proration, allocation order, credits and trials.
    - Prioritised the backlog with finance and engineering; ran reconciliation-focused UAT.
  team:
    - Engineering designed and built the services, integrations and migrations.
    - Finance defined accounting requirements and signed off reconciliation.
    - Customer success fed in billing disputes and customer-facing edge cases.
metrics:
  - label: Invoices traceable to an active subscription
    value: REPLACE
    kind: target
  - label: Unallocated payments at month-end
    value: REPLACE
    kind: target
---

## Project overview

A redesign of the billing and payments foundation: how invoices are generated from subscriptions, how incoming payments are matched and allocated, how trials and premium tiers are priced, and how the whole ledger reconciles with finance's records.

## Business context

Billing had grown feature by feature. Trials, premium pricing and mid-cycle changes had each been added as special cases, and payments arrived through several channels with inconsistent references. Finance spent significant time each month matching payments to invoices by hand, and some billable usage was never invoiced at all.

## Problem definition

> The business cannot reliably say what it is owed, by whom and for what, because invoices, subscriptions and payments are not connected by consistent rules.

Symptoms: unallocated payments, invoices with no clear subscription behind them, trials that silently became free usage, and month-end reconciliation that depended on individual knowledge.

## Discovery and research

- **Quote-to-cash walkthroughs** with finance, sales and customer success, following real accounts from sign-up to payment.
- **Ledger sampling** to classify mismatches — unmatched payments, duplicate invoices, missed renewals, expired trials still active.
- **Dispute review** of customer billing complaints to find the rules customers actually experienced.
- **Payment-channel analysis** to understand how references arrived from each channel.

Most leakage came from a small number of rule gaps — trials without enforced end states and plan changes without proration — not from one large failure.

## Product objectives

1. Every invoice traceable to a subscription and a pricing rule.
2. Every payment allocated by a deterministic, documented rule.
3. Trials that convert, extend or expire — never drift.
4. Month-end reconciliation that finance can run without manual matching.

## My role and ownership

I owned the billing domain from a product perspective: the process maps, the domain model, the business rules and the prioritised backlog. I worked with engineering on the architecture trade-offs and with finance on accounting correctness, and I led UAT for reconciliation scenarios.

## Product strategy

**Fix the rules before the screens.** The strategy was to make the billing engine deterministic — same inputs, same invoice — and only then improve customer-facing billing experiences. A correct ledger with a plain UI beats a polished UI on a ledger nobody trusts.

## Scope and prioritisation

| Priority | Scope | Rationale |
|---|---|---|
| Must | Subscription-driven invoice generation | Closes the biggest leakage source |
| Must | Payment matching and allocation rules | Removes manual month-end work |
| Must | Trial lifecycle with enforced end states | Stops unbilled usage |
| Should | Proration for upgrades and downgrades | Fairness and dispute reduction |
| Should | Reconciliation report for finance | Month-end sign-off |
| Later | Customer self-service billing portal | Depends on a stable engine |

## Solution design

- **Domain model:** customer → subscription → invoice → payment → allocation, each with a clear owner and lifecycle.
- **Invoice generation** driven by subscription state and the pricing catalogue, including premium tiers.
- **Payment allocation** that applies payments to the oldest open invoice by default, with documented overrides.
- **Unmatched-payment queue** for payments that cannot be allocated automatically, with an audit trail of manual decisions.
- **Reconciliation view** summarising billed, collected, outstanding and unallocated amounts per period.

## Business rules and edge cases

- Partial payments allocate to the oldest open invoice; the remainder carries forward as credit.
- Overpayments create a customer credit, never a silent write-off.
- Upgrades mid-cycle are prorated from the change date; downgrades take effect at the next renewal.
- Trials must end in one of three states — converted, extended (with approval) or expired.
- Voided invoices are kept, never deleted, and reference their replacement.
- Currency and tax rules are applied at invoice time and stored with the invoice.

## Stakeholder collaboration

Finance was a co-owner of the rules: every allocation and proration rule was reviewed with them before build. Customer success reviewed customer-facing wording on invoices and receipts. Disputed rules were escalated to a named decision-maker and recorded.

## Execution and delivery

Delivered in phases behind data migrations: domain model and invoice generation first, then allocation, then trials and proration. Each phase included a migration plan for existing accounts and a rollback path. Historical data was migrated and reconciled before the old logic was retired.

## Testing and validation

- Scenario-based test cases for every business rule, including partial, over- and duplicate payments.
- Parallel runs comparing new invoice output with the existing process before cut-over.
- Finance-led reconciliation of a full billing period as the release gate.

## Outcomes and measurable impact

*Validated outcomes will be published here once confirmed.* Measures being tracked:

- Unallocated payments at month-end.
- Time finance spends on manual reconciliation.
- Revenue identified from previously unbilled usage.
- Billing-related customer disputes.

## Lessons learned

- In financial products, edge cases *are* the product. Listing them early was the most valuable artefact in the project.
- A rule finance cannot explain to an auditor is a rule that will be overridden by hand.
- Migrations deserve the same product attention as new features — they are where trust is won or lost.
