---
slug: subscription-activation
order: 5
title: Subscription & Product Activation
shortTitle: Subscriptions & Activation
status: proposed
reviewed: false
domain: SaaS & subscriptions
organisation: Zeraki
role: Product Manager — lifecycle model, entitlements and pricing rules
timeframe: REPLACE — e.g. 2026
summary: A single subscription lifecycle — trial, activation, upgrade, downgrade, renewal and lapse — that decides what each customer can access, so entitlements always match what they pay for.
focus:
  - Product activation
  - Subscription lifecycle
  - Premium pricing
  - Trial periods
  - Upgrades & downgrades
  - Product entitlements
  - Customer lifecycle management
contribution:
  personal:
    - Defined the subscription lifecycle states and the transitions between them.
    - Designed the entitlement model linking plans to product features.
    - Wrote rules for trials, upgrades, downgrades, renewals and lapses.
    - Aligned sales, customer success and finance on activation responsibilities.
  team:
    - Engineering to design the entitlement service and integrations.
    - Sales and customer success to validate activation and renewal flows.
    - Finance to confirm alignment with billing and revenue recognition.
metrics:
  - label: Accounts whose entitlements match their active plan
    value: REPLACE
    kind: target
  - label: Time from payment to product activation
    value: REPLACE
    kind: target
---

## Project overview

A proposed Subscription & Product Activation capability that turns a customer's plan into the exact set of product features they can use — automatically, from trial through renewal. It connects to the billing architecture so that what a customer pays for and what they can access never drift apart.

## Business context

Product access was often switched on manually after a sale, and switched off inconsistently when subscriptions lapsed. Premium features were sometimes available to customers on lower tiers, and some paying customers waited for activation. Trials had no consistent end-to-end flow.

## Problem definition

> What customers can access is not reliably tied to what they have bought, causing revenue leakage, delayed activation and inconsistent customer experiences.

## Discovery and research

- **Account sampling** comparing active plans with enabled features.
- **Activation journey mapping** from signed deal to first use, including every manual hand-off.
- **Interviews** with sales, customer success and finance on trials, upgrades and renewals.
- **Pricing review** of current tiers and premium add-ons.

The core insight: activation was treated as a task someone performs, when it should be a consequence of subscription state.

## Product objectives

1. Entitlements derived automatically from subscription state.
2. Activation triggered by a confirmed sale or payment, not a manual request.
3. A consistent trial experience with defined outcomes.
4. Upgrades and downgrades that adjust access and billing together.
5. Lapsed subscriptions handled predictably, with grace periods.

## My role and ownership

I own the lifecycle and entitlement model, the business rules and the requirements. This case study documents a **proposed** design; outcomes below are objectives, not results.

## Product strategy

**State drives access.** A single subscription state machine is the source of truth; billing reads from it, and the product reads entitlements from it. Removing manual activation removes a whole class of errors.

## Scope and prioritisation

| Priority | Scope | Rationale |
|---|---|---|
| Must | Subscription state machine | Single source of truth |
| Must | Plan-to-feature entitlement map | Access matches payment |
| Must | Automated activation on confirmation | Faster time to value |
| Should | Trial flows with conversion paths | Predictable trial outcomes |
| Should | Upgrade / downgrade handling | Self-consistent changes |
| Later | Self-service plan changes | After rules are proven |

## Solution design

**Lifecycle:** Trial → Active → (Upgraded / Downgraded) → Renewal due → Renewed **or** Grace period → Lapsed → Reactivated.

- **Entitlement map:** each plan and add-on lists its features; access checks read from the map rather than per-account toggles.
- **Activation:** confirmed payment or approved sale moves the subscription to Active and applies entitlements automatically.
- **Trials:** a fixed length, a defined feature set and three outcomes — converted, extended with approval, or expired.
- **Plan changes:** upgrades apply immediately with prorated billing; downgrades apply at renewal.
- **Lapse handling:** a grace period with reminders, then reduced access, with data retained for reactivation.

## Business rules and edge cases

- Entitlements are never granted manually outside an approved, logged override.
- Overrides expire automatically and are visible in reports.
- A downgrade that would remove a feature in active use warns the customer before it applies.
- Reactivation within the retention window restores the previous configuration.
- Trial extensions require approval and are limited in number.

## Stakeholder collaboration

Sales, customer success and finance review the lifecycle together, because each owns a different transition. Open questions and decisions are logged in the PRD with owners and dates.

## Execution and delivery

Planned in phases: state machine and entitlement map first, then automated activation, then trials and plan changes. Existing accounts will be migrated with a reconciliation report to resolve mismatches before switching to automated enforcement.

## Testing and validation

Planned validation:

- State-transition tests for every lifecycle path.
- Entitlement checks per plan and add-on.
- Migration dry-run comparing current access with entitlement-derived access.
- UAT with customer success on real account scenarios.

## Outcomes and measurable impact

*This project is proposed. No outcomes are claimed.* Planned success measures:

- Share of accounts whose access matches their active plan.
- Time from payment confirmation to activation.
- Trial-to-paid conversion rate.
- Manual entitlement overrides in use.

## Lessons learned

*To be completed after delivery.* Early lesson from discovery: the most useful artefact so far is a single table showing every plan, every feature and every state — it exposed disagreements that months of meetings had not.
