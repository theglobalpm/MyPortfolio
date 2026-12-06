---
title: Asset Management
slug: asset-management
order: 3
status: in-progress
reviewed: false
summary: " A centralised asset management solution designed to give the organisation end-to-end visibility and control over its physical assets. The project addresses fragmented asset records, undocumented handovers, limited accountability and gaps in employee clearance by introducing a structured asset lifecycle covering onboarding, assignment, transfers, maintenance and offboarding. It aims to establish a reliable record of what the organisation owns, who is responsible for each asset, where it is located and its current condition, supported by approvals and an auditable history of asset movements and changes."
domain: Operational workflows
organisation: Zeraki
role: Product Manager — lifecycle design, requirements and UAT
timeframe: REPLACE — e.g. 2025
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
    - >-
      Mapped the asset lifecycle and the hand-offs between operations, finance
      and staff.
    - Defined asset states, transitions and the approval rules for each.
    - Wrote the PRD, user stories and acceptance criteria.
    - Designed and ran UAT with operations, including offboarding scenarios.
  team:
    - Engineering built the asset register, workflows and notifications.
    - Operations supplied the existing inventory and validated workflows.
    - Finance defined depreciation and write-off requirements.
metrics:
  - value: REPLACE
    label: Assets with a known current holder
    kind: target
  - value: REPLACE
    label: Departing staff with all assets returned
    kind: target
---
**Asset Management &amp; Accountability System**

**Project overview**

An Asset Management capability designed to centralise organisational asset records and establish accountability throughout the asset lifecycle.

The proposed system addresses the management of company equipment across departments and regions, connecting asset registration, assignment, transfers, condition tracking, repairs, financial records and employee clearance.

The objective is to establish a reliable source of truth for organisational assets, ensuring that every asset has a traceable ownership history, an accountable holder and a documented condition.

**Business context**

Asset records were maintained in separate Excel spreadsheets, with different structures for different asset categories.

Assets included laptops, motorbikes, power banks, raincoats, helmets, reflectors, cameras, projectors and other office and field equipment.

The fragmented approach created several operational challenges:

- Asset records were distributed across multiple spreadsheets.
- Different asset categories required different information and identifiers.
- Employee-to-asset assignments were not consistently maintained.
- Transfers and handovers were sometimes communicated through email, phone calls or verbal agreements.
- Repairs, condition changes and reported issues were recorded inconsistently.
- A separate spreadsheet was maintained for assets that could not be accounted for.
- Employee exit clearance lacked a systematic record confirming asset returns and their condition.

This limited visibility into asset ownership, condition, location and financial value, creating operational, financial and audit risks.

**Problem definition**

How might we establish a reliable and traceable asset management process that gives the organisation visibility into asset ownership, condition, movement and financial accountability throughout the asset lifecycle?

The underlying problem was not simply fragmented recordkeeping. It was the absence of a consistent chain of custody connecting an asset to its current holder, historical movements and final disposition.

**Discovery and research**

The discovery process focused on understanding asset management challenges across six distinct personas.

**1. Persona-based discovery**

|  |  |
| ---------------------------------- | ------------------------------------------------------------------------ |
| **Persona** | **Primary need** |
| Asset custodian – Operations/Admin | Know the current holder, location and condition of every asset |
| Clearance owner – HR | Confirm all assigned assets are returned before employee clearance |
| Financial controller – Finance | Reconcile financial asset records with physical assets |
| Line manager | Track assets held by team members and ensure handovers are recorded |
| Asset holder – Sales | Know which assets are assigned to them and report damage or loss |
| Asset holder – Office/Technical | Ensure assigned equipment matches actual possession and job requirements |

**2. Discovery activities**

- **Asset record assessment:** Examining existing spreadsheets and identifying differences in asset data structures.
- **Persona mapping:** Separating the needs of asset custodians, HR, Finance, managers and asset holders.
- **Process analysis:** Identifying gaps in asset issuance, transfers, repairs, returns and employee exits.
- **Operational problem identification:** Understanding how informal handovers create discrepancies between recorded and physical ownership.
- **Hypothesis development:** Defining functional, emotional and operational needs for each persona.

**Core discovery insight**

Asset management is not just about knowing what an organisation owns. It is about knowing who is accountable for each asset, what condition it is in, where it is and what has happened to it throughout its lifecycle.

The chain of custody is the central product challenge.

**Product objectives**

1. Establish a centralised asset register across asset categories.
2. Maintain a confirmed relationship between each asset and its current holder.
3. Track asset condition, location and movement throughout its lifecycle.
4. Maintain a complete history of asset issuance, transfers, repairs and returns.
5. Introduce documented asset clearance as part of employee exit processes.
6. Improve visibility into asset ownership and accountability for managers.
7. Support reconciliation between physical assets and financial asset records.
8. Reduce unaccounted-for assets and discrepancies caused by informal handovers.

**My role and ownership**

**Role: Product Manager**

I led the product discovery and problem-definition work for the proposed Asset Management capability.

My responsibilities included:

- Structuring the opportunity and documenting the underlying business problem.
- Identifying and defining six distinct user personas.
- Developing persona-specific functional goals, obstacles and success measures.
- Analysing existing asset management processes and spreadsheet structures.
- Identifying operational gaps across asset issuance, transfers, repairs and employee clearance.
- Translating discovery findings into product requirements and prioritisation considerations.
- Defining the product opportunity and documenting assumptions requiring further validation.

The case study documents the discovery and proposed product direction. It does not represent completed implementation or verified business outcomes.

**Product strategy**

**One asset record. One accountable holder. A complete lifecycle history.**

The proposed strategy is to establish a central asset record that connects physical ownership, operational history and financial information.

Rather than managing asset categories independently, the system should provide a consistent asset management framework while retaining the category-specific information required by different asset types.

The product should support different responsibilities across departments:

- Operations/Admin manages asset records and custody.
- HR oversees employee clearance.
- Finance maintains financial asset information and reconciliation.
- Managers oversee assets held by their teams.
- Employees acknowledge receipt, report issues and return assigned assets.

This approach creates shared visibility while maintaining clear ownership of operational responsibilities.

**Scope and prioritisation**

|  |  |  |
| ------------ | ------------------------------------------- | ----------------------------------------------------------- |
| **Priority** | **Scope** | **Rationale** |
| Must | Centralised asset register | Establish a single source of truth |
| Must | Asset categorisation | Support different asset types and their required attributes |
| Must | Employee-to-asset assignment | Establish accountability for every issued asset |
| Must | Asset condition tracking | Maintain visibility into asset status |
| Must | Asset movement and transfer history | Preserve chain of custody |
| Must | Asset issuance and return records | Document handovers |
| Must | Employee clearance records | Identify outstanding assets during exits |
| Should | Repair and maintenance history | Track asset condition and repair activity |
| Should | Reported asset issues | Improve visibility into damage and loss |
| Should | Financial asset information | Support reconciliation and audit requirements |
| Should | Department and regional visibility | Support operational accountability |
| Later | Advanced reporting and replacement planning | Support longer-term asset utilisation and budgeting |

**Solution design**

The proposed solution is built around a central asset record and a lifecycle-based approach to asset accountability.

**1. Centralised asset register**

Each asset has a unique record containing its identifying information, category, current holder, location, condition and relevant history.

The system supports category-specific attributes.

Examples include:

- **Motorbikes:** Registration plate and logbook references.
- **Cameras:** Category and net book value.
- **Laptops:** Assigned employee, department and condition.
- **General equipment:** Asset holder, condition and assignment history.

This allows different asset types to be managed consistently without forcing every category into an identical data structure.

**2. Asset assignment and issuance**

When an asset is issued to an employee, the record should establish:

- The asset being issued.
- The employee receiving it.
- The issuing officer.
- The issuance date.
- The asset's condition at issuance.
- Acknowledgement of receipt.

This creates an accountable starting point for the asset's custody history.

**3. Asset transfers and handovers**

Assets may move between employees, departments or regions.

The proposed workflow records the movement and updates the current holder while retaining the previous assignment history.

This addresses informal transfers where an employee may physically hand over equipment without the official asset register being updated.

**4. Asset condition and maintenance**

The system should maintain a structured record of asset condition changes, reported issues and repairs.

This provides visibility into:

- Asset condition at issuance.
- Damage or loss reports.
- Repair history.
- Repair costs where applicable.
- Condition at return.

The objective is to replace fragmented free-text records with traceable asset history.

**5. Employee exit clearance**

The proposed clearance capability connects asset accountability to the employee exit process.

HR needs visibility into all assets assigned to a departing employee.

The process should support:

- Retrieving the employee's assigned asset list.
- Recording returned assets.
- Documenting condition at return.
- Identifying outstanding assets.
- Recording who inspected and confirmed the return.
- Maintaining a clearance record.

This reduces the risk of employees being cleared without all assigned company property being accounted for.

**6. Financial asset visibility**

Finance requires visibility into the financial information associated with organisational assets.

The proposed capability should support the relationship between physical asset records and financial information, including purchase costs, depreciation, net book value and supporting documentation.

This enables more reliable asset reconciliation and audit preparation.

**Product screenshots**

*Screens from the FLOW Assets module, shown with sample data.*

![Operations dashboard: assets waiting for signature, assets issued but not yet signed for, assets on record, vehicles grounded or with insurance due, and stock items below minimum](/images/asset-management/dashboard.webp "Operations dashboard: sign-offs waiting, issued-but-unsigned assets, vehicles needing attention and low stock at a glance.")

![Asset register listing each asset's tag, make and model, serial number, current holder, condition and status, with search and filters by type, status and condition](/images/asset-management/asset-register.webp "Asset register: every asset with its tag, serial, holder, condition and status, searchable and filterable.")

![Register asset form with type, make and model, specs, serial number, new or refurbished, and warranty date](/images/asset-management/register-asset-form.webp "Registering an asset: required make, model and serial number, plus specs, condition at purchase and warranty.")

**Business rules and edge cases**

The proposed product requirements need to account for the following rules:

- Every registered asset must have a unique identifier.
- An asset's current holder must be distinguishable from its historical holders.
- An asset transfer must update the current assignment while preserving the previous assignment history.
- Asset issuance should capture the condition at the time of handover.
- Asset returns should capture the condition at the time of inspection.
- An employee's asset list must reflect their current assignments, not historical assignments.
- Reported damage or loss must be traceable to the relevant asset.
- Repair history must remain associated with the asset throughout its lifecycle.
- Employee clearance must identify outstanding assigned assets.
- Assets that cannot be accounted for must remain identifiable for investigation and reconciliation.
- Financial information and physical asset records must be reconcilable.
- Different asset categories must support their relevant identifying and financial attributes.

**Important edge cases**

The design should also consider:

- An asset transferred without a formally recorded handover.
- An employee leaving while holding multiple assets.
- An asset returned in a damaged or incomplete condition.
- An asset reported lost while still assigned to an employee.
- An asset undergoing repair while its employee assignment changes.
- An asset retained by a department rather than assigned to an individual.
- An asset physically held by one employee but recorded against another.
- A discrepancy between the financial register and the physical asset register.
- An asset being disposed of or retired while still appearing as active.
- An employee disputing responsibility for an asset they did not receive.

These scenarios require clear ownership, status management and an auditable history.

**Stakeholder collaboration**

The product requires cross-functional collaboration because asset accountability extends beyond Operations.

- **Operations/Admin:** Asset registration, assignment, transfers, repairs and reconciliation.
- **HR:** Employee onboarding, transfers and exit clearance.
- **Finance:** Asset valuation, depreciation, supporting documentation and audits.
- **Line Managers:** Team asset visibility and handover accountability.
- **Employees:** Receipt acknowledgement, issue reporting and asset returns.
- **Engineering:** Data structures, lifecycle management, access permissions and workflow implementation.

Product Management coordinates these requirements into a consistent operating model.

**Execution and delivery**

The proposed delivery approach prioritises establishing reliable asset records before introducing more advanced workflows.

**Phase 1: Asset register and data structure**

- Establish the central asset register.
- Define asset categories and their required attributes.
- Consolidate existing asset records.
- Identify duplicates and unaccounted-for assets.

**Phase 2: Asset ownership and movement**

- Introduce employee-to-asset assignments.
- Record issuance and receipt acknowledgement.
- Support transfers between employees, departments and regions.
- Maintain assignment history.

**Phase 3: Asset lifecycle management**

- Introduce condition tracking.
- Record damage and loss reports.
- Maintain repair and maintenance history.
- Support asset returns and inspections.

**Phase 4: Employee clearance and financial visibility**

- Introduce asset clearance records.
- Provide HR with outstanding asset visibility.
- Support Finance's asset reconciliation requirements.
- Improve reporting across departments and regions.

The phases are a proposed prioritisation approach, not a confirmed release schedule.

**Testing and validation**

The proposed validation approach includes:

- **Asset registration tests:** Confirm that different asset categories capture their required information.
- **Assignment tests:** Verify that assets are linked to the correct employees.
- **Transfer tests:** Confirm that ownership changes are recorded without losing historical assignments.
- **Condition tests:** Verify that condition changes are reflected in the asset history.
- **Repair tests:** Confirm that reported issues and repair records remain associated with the correct asset.
- **Clearance tests:** Verify that all currently assigned assets appear during employee exit clearance.
- **Return tests:** Confirm that returned assets have documented inspection and condition records.
- **Reconciliation tests:** Compare physical asset records with financial asset information.
- **Access tests:** Validate that users can access the information required for their responsibilities.

**Outcomes and measurable impact**

This project is in the discovery and proposed design stage. No implementation outcomes or quantified impact are claimed.

The intended success measures include:

|  |  |
| ------------------------------------------------------------ | ---------------------------- |
| **Metric** | **What it measures** |
| % of active assets with confirmed current holders | Asset accountability |
| % of assets with documented condition | Asset record completeness |
| % of employee exits with documented asset clearance | Clearance compliance |
| Number of unaccounted-for assets | Asset loss and tracking gaps |
| % of transfers recorded at handover | Chain-of-custody integrity |
| Number of physical-to-financial reconciliation discrepancies | Financial accuracy |
| Time required to retrieve an employee's asset list | Operational efficiency |
| Time from damage report to recorded asset status | Issue management efficiency |

**Lessons learned**

The most important discovery was that asset management is fundamentally a chain-of-custody problem.

An asset register can contain thousands of records and still fail to provide accountability if it cannot establish who currently holds an asset, who previously held it and whether the transfer was acknowledged.

The six-persona approach also highlighted that asset management is not exclusively an Operations responsibility. HR needs clearance evidence, Finance needs financial accuracy, managers need team visibility and employees need accurate records of what has been assigned to them.

**Key product lesson:** A reliable asset management system must connect the physical asset, its accountable holder, its operational history and its financial record. Centralising spreadsheets alone does not solve the underlying problem.