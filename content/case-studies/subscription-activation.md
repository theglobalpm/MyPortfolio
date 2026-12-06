---
title: ZL Subscription & Product Activation
slug: subscription-activation
order: 5
status: in-progress
reviewed: false
summary: "A subscription-based platform supporting two business models: B2B and B2B2C.\n•\tB2B: Institutions pay directly for the service. The platform manages billing, invoicing, payment tracking, access control, subscriptions and applicable churn processes.\n•\tB2B2C: End users make payments directly through a separate customer-facing platform. The system integrates payment confirmations with institutional billing records, automating invoice generation, tax invoicing where applicable, and collection reconciliation.\nThe product ensures consistent billing, payment visibility and subscription management across both business models.\n\n"
domain: SaaS & subscriptions
organisation: Zeraki
role: Product Manager — lifecycle model, entitlements and pricing rules
timeframe: "2026"
shortTitle: Subscriptions & Activation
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
    - >-
      Defined the subscription lifecycle states and the transitions between
      them.
    - Wrote rules for trials, upgrades, downgrades, renewals and lapses.
    - >-
      Aligned sales, customer success and finance on activation
      responsibilities.
    - UAT, Testing & creating a POC
---
**Billing &amp; Payments Architecture for ZL Product**

**Project overview**

A billing and payments capability designed to support a subscription-based digital learning product across two business models: B2B and B2B2C.

The solution connects invoicing, payment confirmation, collection records and subscription activation into a consistent billing workflow. It ensures that payments made directly by institutions or by their end customers are accurately reflected in the institution's billing account, while maintaining the financial controls required for service access and tax compliance.

**Business context**

The product supported two distinct payment journeys, but both required a consistent financial record and subscription management process.

Under B2B, institutions paid directly for their subscriptions. Under B2B2C, end users made payments through a separate customer-facing platform, requiring payment information to flow back into the central billing system.

This introduced several product and operational challenges:

- Maintaining consistent billing records across different payment channels.
- Ensuring payments initiated outside the billing platform were reflected accurately.
- Connecting proforma invoices, tax invoices and collection records.
- Preventing service activation before the required payment confirmation.
- Maintaining accurate subscription and product activation records.
- Supporting financial reconciliation without duplicating payment records.

**Problem definition**

How might we build a unified billing architecture that supports different payment models while ensuring accurate invoicing, payment reconciliation, tax compliance and subscription activation?

**Discovery and research**

The product requirements were shaped around understanding the existing billing journeys, financial controls and operational dependencies.

Key discovery activities included:

- **Billing journey analysis:** Mapping the payment and invoicing processes for both B2B and B2B2C.
- **Payment flow analysis:** Understanding where payments originate, how confirmations are received and how collections are recorded.
- **Stakeholder collaboration:** Gathering requirements from Finance, Sales, Relationship Managers and Engineering.
- **Business rule definition:** Identifying payment thresholds, invoice requirements, activation dependencies and exception scenarios.
- **Process gap identification:** Examining how external payment confirmations translate into internal billing and subscription records.

The core insight: **A payment channel and a billing system do not have to be the same system, but they must maintain consistent financial records and enforce the same subscription rules.**

**Product objectives**

1. Support B2B and B2B2C billing within a unified billing architecture.
2. Automate invoice generation and collection recording based on the applicable payment journey.
3. Maintain accurate financial records regardless of where payment originates.
4. Enforce payment requirements before granting product access.
5. Support tax-compliant invoicing where applicable.
6. Improve payment visibility and reconciliation for internal teams.
7. Reduce manual billing interventions and inconsistencies.

**My role and ownership**

I contributed to the product definition and requirements for the billing and payment workflows.

My responsibilities included:

- Translating business and financial requirements into functional product requirements.
- Defining billing rules for the different business models.
- Mapping payment, invoicing, collection and activation dependencies.
- Identifying edge cases and operational exceptions.
- Working with Finance, Sales, Relationship Managers and Engineering to validate requirements.
- Defining acceptance criteria and supporting product testing and validation.

This case study focuses on the product design, business rules and requirements. It does not claim unverified financial or operational outcomes.

**Product strategy**

**One billing architecture, multiple payment journeys, consistent financial records.**

The strategy was to separate the point at which payment is initiated from the system responsible for maintaining the institution's billing records.

The billing platform remains responsible for institutional invoicing, payment records, collections and subscription management, while integrating with external payment channels where necessary.

This allows the product to support different commercial models without creating separate and inconsistent billing processes.

**Scope and prioritisation**

|  |  |  |
| ------------ | --------------------------------------- | ---------------------------------------------------------------------- |
| **Priority** | **Scope** | **Rationale** |
| Must | B2B billing workflow | Support direct institutional payments |
| Must | B2B2C payment integration | Reflect externally initiated payments in institutional billing records |
| Must | Proforma invoice generation | Establish the billing obligation |
| Must | Tax invoice generation where applicable | Maintain tax compliance |
| Must | Collection recording | Maintain accurate institutional payment records |
| Must | Payment validation and access control | Prevent access before required payment confirmation |
| Should | Payment reconciliation | Improve financial visibility and exception management |
| Should | Billing history and audit trail | Support financial accountability |
| Later | Additional payment channels | Extend the architecture without redesigning core billing |

**Solution design**

The solution supports two business models through distinct payment journeys that converge into a common institutional billing record.

**1. B2B – Direct institutional payments**

The institution pays directly for the subscription.

The billing platform manages the complete billing lifecycle, including:

- Proforma invoice generation.
- Payment recording and status tracking.
- Tax invoice generation where applicable.
- Subscription management.
- Product access and activation.
- Applicable churn processes.

**Key business rule:** Full payment of the proforma invoice is required before the institution receives access to the subscribed product.

**2. B2B2C – End-user payments**

End users pay directly through a separate customer-facing platform.

Upon receiving payment confirmation from the payment platform, the billing system:

1. Generates the corresponding proforma invoice.
2. Issues a tax invoice where applicable.
3. Records a collection equivalent to the confirmed payment against the institution.
4. Updates the institution's billing records.

The billing platform therefore maintains the institution's financial records even though payment is initiated and processed externally.

**Key business rule:** External payment confirmation must be reflected in the institution's billing records and satisfy the required payment conditions for product access.

**3. Unified billing and activation**

Both payment journeys feed into a consistent subscription and product activation process.

The architecture maintains a relationship between:

- The institution's subscription.
- The applicable product and billing obligation.
- The generated invoices.
- Confirmed payments and recorded collections.
- Product access and activation status.

This ensures that the commercial agreement, financial records and product access remain aligned.

**Business rules and edge cases**

The product requirements account for the following rules:

- A B2B institution pays directly through the institutional billing journey.
- B2B2C payments originate from the customer-facing payment platform.
- External payment confirmation must trigger the corresponding billing records.
- A proforma invoice must be generated for the applicable billing transaction.
- Tax invoices are generated where applicable.
- B2B2C collections are recorded against the institution, not treated as unrelated customer-level billing.
- Full proforma invoice payment is required before product access is granted.
- Product activation must respect the subscription's payment and eligibility conditions.
- Product activation and billing records must remain consistent when subscription changes occur.
- Financial records must support traceability between invoices, payment confirmations and collections.

**Important product considerations**

The architecture must also account for:

- Partial payments that do not satisfy the full-payment activation requirement.
- Duplicate or repeated external payment confirmations.
- Delayed payment confirmations.
- Payments received without a corresponding billing record.
- Invoice generation failures.
- Differences between external payment references and internal billing records.
- Failed or reversed payments.
- Subscription changes and their impact on outstanding billing obligations.

These scenarios require defined exception-handling and reconciliation rules rather than relying on manual corrections.

**Stakeholder collaboration**

The solution requires collaboration across several business functions:

- **Finance:** Invoice accuracy, collection records, tax compliance and reconciliation.
- **Sales:** Commercial agreements, subscription eligibility and customer onboarding.
- **Relationship Managers:** Institutional billing visibility and customer account support.
- **Engineering:** Payment integrations, invoice generation, collection recording and activation logic.
- **Product Management:** Business rules, requirements, prioritisation, dependencies and acceptance criteria.

The central product responsibility is ensuring that each team's operational requirements translate into one consistent system behaviour.

**Execution and delivery**

The work was structured around the core billing dependencies:

1. Define the billing requirements for B2B and B2B2C.
2. Establish the relationship between invoices, payment confirmations and collections.
3. Define payment validation and product activation rules.
4. Translate business rules into functional requirements and acceptance criteria.
5. Validate the workflows through end-to-end testing.
6. Identify and resolve discrepancies across billing, payment and activation records.

Testing must cover both the standard payment journeys and exception scenarios before the workflows are considered production-ready.

**Testing and validation**

Key validation scenarios include:

- Successful B2B payment and invoice generation.
- Successful B2B2C payment confirmation and collection recording.
- Tax invoice generation where applicable.
- Verification that collections are associated with the correct institution.
- Prevention of product activation before full payment.
- Handling of partial and duplicate payments.
- Handling of delayed external payment confirmations.
- Verification of billing records against external payment records.
- Validation of subscription and product activation consistency.

**Outcomes and measurable impact**

The product objectives are to achieve:

- Accurate billing records across both business models.
- Improved visibility into institutional payments and collections.
- Reduced manual intervention in invoice and collection processing.
- Consistent enforcement of payment requirements before activation.
- Improved traceability between payment confirmations, invoices and collections.
- Greater reliability in subscription and product access management.

No quantified impact is claimed here without verified production data.

**Lessons learned**

The key product lesson is that billing is not simply an invoicing function. It is a system of connected financial and operational decisions.

A payment can originate in one platform, be recorded in another, generate tax documentation and ultimately determine whether a customer receives access to a service.

Designing these workflows requires understanding the complete transaction lifecycle rather than optimising individual steps in isolation.

**The most important design principle:** Every payment must have a traceable relationship to its billing obligation, collection record and applicable product entitlement.