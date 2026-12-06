---
slug: asset-management
order: 3
title: Asset Management
status: tested
reviewed: false
domain: Operational workflows
organisation: Zeraki
role: Product Manager — lifecycle design, requirements and UAT
timeframe: REPLACE — e.g. 2025
summary: A full asset lifecycle — onboarding, assignment, maintenance and offboarding — with approvals and an audit trail, so the organisation always knows what it owns, who holds it and what state it is in.
focus:
  - Asset onboarding
  - Asset registration
  - Assignment
  - Tracking
  - Repairs & maintenance
  - Offboarding
  - Documentation & approvals
  - Accountability & audit trails
contribution:
  personal:
    - Mapped the asset lifecycle and the hand-offs between operations, finance and staff.
    - Defined asset states, transitions and the approval rules for each.
    - Wrote the PRD, user stories and acceptance criteria.
    - Designed and ran UAT with operations, including offboarding scenarios.
  team:
    - Engineering built the asset register, workflows and notifications.
    - Operations supplied the existing inventory and validated workflows.
    - Finance defined depreciation and write-off requirements.
metrics:
  - label: Assets with a known current holder
    value: REPLACE
    kind: target
  - label: Departing staff with all assets returned
    value: REPLACE
    kind: target
---

## Project overview

An internal Asset Management module that tracks every company asset — laptops, devices, equipment — from the moment it is acquired to the moment it is retired. Each asset has a single record, a current state and a current holder, and every change is approved and logged.

## Business context

Assets were tracked in spreadsheets and through informal hand-overs. When staff changed roles or left, it was not always clear what they held. Repairs were arranged ad hoc, and finance had limited visibility of asset condition for depreciation and write-off decisions.

## Problem definition

> The organisation cannot reliably say which assets it owns, who holds them and what condition they are in, which creates loss, cost and audit risk.

## Discovery and research

- **Lifecycle walkthroughs** with operations covering acquisition, issue, repair, return and disposal.
- **Inventory reconciliation** comparing spreadsheet records with physical spot checks.
- **Offboarding review** of recent leavers to see where asset recovery broke down.
- **Finance interviews** on depreciation, insurance and write-off evidence requirements.

The most expensive gap was offboarding: asset recovery depended on someone remembering to ask.

## Product objectives

1. A single register of all assets with a unique identifier.
2. A known holder and state for every asset at all times.
3. Approvals and documentation captured at each lifecycle step.
4. Asset recovery built into staff offboarding.
5. A complete audit trail for every asset.

## My role and ownership

I owned the lifecycle model, the state rules and the requirements, and I ran UAT with operations. I made the scope calls on what the first release would and would not cover, and I owned the decision log.

## Product strategy

**Model the lifecycle, not the inventory.** A list of assets goes stale; a lifecycle with enforced transitions stays accurate because every change has to pass through it.

## Scope and prioritisation

| Priority | Scope | Rationale |
|---|---|---|
| Must | Registration and unique tagging | Foundation for everything else |
| Must | Assignment and return with acknowledgement | Establishes accountability |
| Must | Offboarding checklist linked to assigned assets | Largest loss source |
| Should | Repairs and maintenance tracking | Cost and condition visibility |
| Should | Audit trail and reports | Finance and audit needs |
| Later | Barcode / QR scanning | Useful, but not blocking |

## Solution design

The lifecycle is modelled as explicit states with permitted transitions:

**Requested → Registered → In stock → Assigned → In repair → Returned → Retired**

- **Onboarding:** register the asset with category, serial number, purchase details and supporting documents.
- **Assignment:** assign to a staff member, who acknowledges receipt; condition is recorded at hand-over.
- **Maintenance:** raise a repair, track the vendor, cost and turnaround, and return the asset to stock or its holder.
- **Offboarding:** a leaver's asset list appears automatically on their exit checklist; exit cannot be completed until each asset is returned or written off with approval.
- **Audit trail:** every transition records who, when, why and any attached evidence.

### Product screenshots

*Screens from the FLOW Assets module, shown with sample data.*

![Operations dashboard: assets waiting for signature, assets issued but not yet signed for, assets on record, vehicles grounded or with insurance due, and stock items below minimum](/images/asset-management/dashboard.webp "Operations dashboard: sign-offs waiting, issued-but-unsigned assets, vehicles needing attention and low stock at a glance.")

![Asset register listing each asset's tag, make and model, serial number, current holder, condition and status, with search and filters by type, status and condition](/images/asset-management/asset-register.webp "Asset register: every asset with its tag, serial, holder, condition and status, searchable and filterable.")

![Register asset form with type, make and model, specs, serial number, new or refurbished, and warranty date](/images/asset-management/register-asset-form.webp "Registering an asset: required make, model and serial number, plus specs, condition at purchase and warranty.")


## Business rules and edge cases

- An asset can have only one current holder.
- Assignment requires the recipient's acknowledgement; until then the asset stays "pending hand-over".
- Write-offs require approval and a documented reason (lost, damaged beyond repair, end of life).
- An asset in repair cannot be assigned.
- Records are never deleted — retired assets remain in the register for audit.
- Transfers between staff go through return-and-reassign so condition is captured at each step.

## Stakeholder collaboration

Operations co-designed the workflows and tested them against real hand-overs. HR aligned the offboarding checklist. Finance reviewed write-off approvals and reporting fields.

## Execution and delivery

Built in sprints following the lifecycle: register and assignment first, then repairs, then offboarding and reporting. Existing spreadsheet inventory was cleaned and imported, with unresolved records flagged for physical verification.

## Testing and validation

- Test cases for every state transition, including blocked transitions.
- End-to-end UAT scenarios: new hire issued equipment, device sent for repair, staff member leaving.
- Import validation comparing the migrated register against the cleaned inventory.

## Outcomes and measurable impact

*Validated outcomes will be published here once confirmed.* Measures being tracked:

- Share of assets with a known current holder.
- Assets recovered at offboarding.
- Average repair turnaround time.
- Time to answer an audit or insurance request.

## Lessons learned

- Enforced transitions do more for data quality than reminders or policies.
- Putting asset recovery inside offboarding — instead of next to it — removed the need for anyone to remember.
- Migrating messy data is a product decision: what to clean, what to flag and what to leave behind.
