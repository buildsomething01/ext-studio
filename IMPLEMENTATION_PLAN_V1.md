# UKG Studio End-to-End Redesign — Implementation Plan v2

## Problem Statement

The current Studio UI has **broken end-to-end flows** and does not match the product vision. The existing implementation uses a flat module sidebar, has no Create App Wizard, no persona workbenches, and cannot demonstrate real HCM use cases like event-driven automations, integration mapping, or policy compliance engines.

---

## Gap Analysis

| Feature | Product Spec | Current State | Gap |
|---------|-------------|---------------|-----|
| **Create App Wizard** | 5-step guided flow | Single "Create" click | 🔴 Missing |
| **App Workspace Tabs** | Overview \| UI \| Data \| Logic \| Integrations \| Security \| Test \| Release | Module sidebar with checkboxes | 🔴 Redesign |
| **Persona Workbenches** | Low / Fair / Pro-code switcher | None | 🔴 Missing |
| **Event Subscription** | Subscribe to platform events, trigger workflows | Checkbox list only | 🔴 Needs real flow |
| **Query Builder** | Query UKG objects with filters/conditions | None | 🔴 Missing |
| **Expression/Formula Editor** | Business rules, validations | None | 🔴 Missing |
| **Integration Composer** | API → Business Action with schema mapping | API checkbox list only | 🔴 Missing |
| **Workflow Builder** | Conditions, retries, error paths, timers/SLA | Static placeholder | 🔴 Missing |
| **Custom Table Designer** | Namespaced extension tables | Basic form only | 🟡 Partial |
| **Test Runner** | Run Scenario, API test, workflow trace | None | 🔴 Missing |
| **Release/Conformance** | Checks → UXP → Publish to App Repo | Basic deploy button | 🟡 Needs enhancement |
| **Button CSS** | Inline icon+text | Icons stack vertically | 🔴 Broken |

---

## HCM Use Cases That Must Work End-to-End

These 5 Fair-Code use cases define what the Studio must actually support. Each maps to specific Studio tabs and features.

### Use Case 1: Leave Balance & External HR System Sync

> **Scenario:** Keep leave balances in sync between UKG and an external benefits system.

| Studio Tab | What the builder does |
|------------|----------------------|
| **Overview** | Create app from "Integration App" template |
| **Logic** | Subscribe to `LeaveRequestCreated` event from Event Catalog |
| **Logic** | Build workflow: Event → Query leave balances → Transform data → POST to external API |
| **Integrations** | Create Business Action "SyncLeaveToVendor" from external Benefits API |
| **Integrations** | Map UKG leave fields → vendor API input schema |
| **Logic** | Add error path with retry policy + escalation notification |
| **Test** | Run "API mapping test" — verify payload transformation |
| **Release** | Conformance check → Publish UXP to Dev |

**Studio features required:** Event subscription, Query builder, Integration Composer, Data mapper, Workflow with error paths, Test runner

---

### Use Case 2: HR Case Auto-Routing & SLA Enforcement

> **Scenario:** Auto-route HR tickets based on category/priority with SLA timers.

| Studio Tab | What the builder does |
|------------|----------------------|
| **Logic** | Subscribe to `CaseCreated` event |
| **Data** | Query Builder: filter cases by custom fields (category, priority) |
| **Logic** | Add expression rule: `if priority == "High" → teamLeadQueue` else `→ regularQueue` |
| **Logic** | Add SLA timer block: auto-escalate if unresolved after 4 hours |
| **Logic** | Add notification step: alert assignee + requester |
| **Test** | Run scenario with sample case data |
| **Release** | Publish |

**Studio features required:** Event subscription, Query builder, Expression editor, Workflow with timers, Notification blocks

---

### Use Case 3: Talent Pipeline Enrichment

> **Scenario:** Auto-enrich UKG candidate profiles when external ATS submits new candidates.

| Studio Tab | What the builder does |
|------------|----------------------|
| **Logic** | Subscribe to `ExternalCandidateSubmitted` webhook event |
| **Integrations** | Create Business Action "CreateCandidate" from Recruiting API |
| **Integrations** | Map ATS webhook payload → UKG candidate schema (location, role, skills) |
| **Data** | Add validation formula: `required(name, email, role)` |
| **Logic** | Build workflow: Event → Validate → Map → CreateCandidate action |
| **Test** | Run with sample ATS payload |
| **Release** | Publish |

**Studio features required:** External event subscription, Integration Composer, Schema mapper, Formula validation, Workflow sequencer

---

### Use Case 4: Automated Time-Off Policy Compliance

> **Scenario:** Block or approve time-off requests based on policy limits and accrual balances.

| Studio Tab | What the builder does |
|------------|----------------------|
| **Logic** | Subscribe to `TimeOffRequested` event |
| **Data** | Query: employee accrual data, policy limits |
| **Logic** | Formula: `if (requested > balance) → autoReject; else → forwardForApproval` |
| **Logic** | Add notification: inform requester of decision + reason |
| **Test** | Run scenario: request exceeding balance → expect rejection |
| **Release** | Publish |

**Studio features required:** Event handling, Query builder, Expression language, Conditional workflow, Notification

---

### Use Case 5: Benefits Enrollment Validation & External Feed

> **Scenario:** Validate benefits elections by eligibility rules and batch-push to vendor system.

| Studio Tab | What the builder does |
|------------|----------------------|
| **UI** | Trigger: employee submits benefits form (or API trigger) |
| **Data** | Create custom table `ext.BenefitsSelection` for storing selections |
| **Logic** | Validation rules: eligibility by age, tenure, location, grade |
| **Integrations** | Create Business Action "PushToVendor" from vendor Benefits API |
| **Integrations** | Map selections → vendor schema |
| **Logic** | Batch workflow: collect validated selections → push to vendor |
| **Test** | Run with edge cases (ineligible employee, missing data) |
| **Release** | Publish |

**Studio features required:** Custom table designer, Formula validation, Integration Composer, Batch workflow, Test runner

---

## Proposed Changes

### Phase 1: CSS Fix + Button Foundation

#### [MODIFY] [index.css](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/index.css)
- Make `.btn-primary`, `.btn-secondary`, `.btn-ghost` inherit the `.btn` base class properties (inline-flex, align-items, gap)
- Remove all `.dark` CSS rules throughout the file

---

### Phase 2: Create App Wizard (5 steps)

#### [NEW] [CreateAppWizard.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/CreateAppWizard.jsx)

Step-by-step guided creation:

```
Step 1: Choose Template
┌─────────────────────────────────────────────────────────────────┐
│ ○ Approval App    ○ Integration App    ○ Dashboard App         │
│ ○ Case App        ○ Blank                                       │
└─────────────────────────────────────────────────────────────────┘

Step 2: Pick UI Surfaces (from Registry UI Slots)
┌─────────────────────────────────────────────────────────────────┐
│ ☑ Dashboard Tile   ☑ Profile Panel   ☐ List Action             │
│ ☐ Admin Page       ☐ Form (Modal)                               │
└─────────────────────────────────────────────────────────────────┘

Step 3: Pick Data Sources
┌─────────────────────────────────────────────────────────────────┐
│ UKG Objects:  ☑ Employee  ☑ TimeOff  ☐ Payroll  ☐ Benefits    │
│ ☐ Add custom extension table                                    │
└─────────────────────────────────────────────────────────────────┘

Step 4: Pick Triggers
┌─────────────────────────────────────────────────────────────────┐
│ ○ UI Action    ○ Platform Event    ○ Schedule    ○ API Trigger  │
│ If Event selected: show event picker from catalog               │
└─────────────────────────────────────────────────────────────────┘

Step 5: Collaborators & Workbench Permissions
┌─────────────────────────────────────────────────────────────────┐
│ Nina:  Low-code ▼     Rahul: Fair-code ▼    Priya: Pro-code ▼ │
│ [+ Add collaborator]                                            │
└─────────────────────────────────────────────────────────────────┘
```

#### [MODIFY] [Dashboard.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Dashboard.jsx)
- "Create New App" → navigates to `/create-app`
- Template cards → wizard with template pre-selected

#### [MODIFY] [App.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/App.jsx)
- Add route `/create-app` → `<CreateAppWizard />`

---

### Phase 3: Tab-Based App Workspace

#### [MODIFY] [Workbench.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Workbench.jsx)

Complete rewrite from module-sidebar to tab-based layout:

```
┌──────────────────────────────────────────────────────────────────────┐
│ App: Leave Balance Sync     Env: Dev Sandbox     v0.1.0   [Save]   │
│ ☺ Nina(Low) • ☺ Rahul(Fair) • ☺ Priya(Pro)    [Fair-code ▼]       │
├──────────────────────────────────────────────────────────────────────┤
│ Overview │ UI │ Data │ Logic │ Integrations │ Security │Test│Release │
├──────────────────────────────────────────────────────────────────────┤
│ Asset Tree  │  Center Editor              │  Context Panel          │
│             │  (changes per tab)          │  Preview / Validate     │
└──────────────────────────────────────────────────────────────────────┘
```

**Workbench switcher** controls which tools appear per tab:

| Tab | Low-code sees | Fair-code adds | Pro-code adds |
|-----|--------------|----------------|---------------|
| **UI** | Form Designer, Widget Gallery | — | Custom UI components, Code editor |
| **Data** | Browse core models | Custom tables, Formula editor, Query builder | SDK schema generation |
| **Logic** | Simple workflow blocks (Approve, Notify) | Conditions, Loops, Error paths, Retries, Timers/SLA, Event config | Code actions, Debug |
| **Integrations** | Approved Connectors only | Integration Composer (API→Action), Schema mapper | SDK/CLI connectors, Git |
| **Security** | Role selector | Advanced permissions | Policy code |
| **Test** | "Run Scenario" guided | API mapping test, Workflow trace | Unit tests, Conformance |
| **Release** | Publish (simple) | Version control | Signed packages, CI/CD hooks |

---

### Phase 4: Tab Content (with Fair-Code features)

Each tab is a separate component. Below is what each must support:

#### Overview Tab — `WorkspaceOverview.jsx`
- App summary card (name, type, version, status, environment)
- Quick stats: # of workflows, events, integrations, UI slots
- Collaborator list with workbench badges
- Recent activity log

#### UI Tab — `WorkspaceUI.jsx`
- UI Slot selector (Panel, Tile, Action, Page, Form) from Registry catalog
- Form builder: drag fields (Text, Number, Choice, Date, Boolean)
- Submit button configuration
- Live preview panel

#### Data Tab — `WorkspaceData.jsx`
- **Core Models Browser** — browse and select UKG data objects
- **Custom Table Designer** — create `ext.*` tables with fields
- **Fair-code: Query Builder** — visual query: SELECT fields FROM model WHERE conditions
- **Fair-code: Formula Editor** — expression language for validations (`amount > 0`, `required(name, email)`)

#### Logic Tab — `WorkspaceLogic.jsx`
- **Event Subscription Panel** — browse Event Catalog, subscribe with one click
- **Workflow Builder** — visual flow:
  - Low-code blocks: Approve, Notify, Create Record, Update Record, Wait
  - Fair-code blocks: Condition (if/else), Loop, Error Path, Retry, Timer/SLA, Query, Transform
- **Workflow canvas** showing connected steps
- Each step is configurable (click to edit parameters)

#### Integrations Tab — `WorkspaceIntegrations.jsx`
- **API Catalog** — browse APIs from Registry (filtered by workbench level)
- **Business Action Creator:**
  1. Select API endpoint
  2. Name the action (e.g., "SyncLeaveToVendor")
  3. Map input fields (drag from data model → API input schema)
  4. Map output fields (API response → app data)
- **Low-code: only sees "Approved Connectors"** (pre-curated subset)
- **Fair-code: full Integration Composer** with schema mapper

#### Security Tab — `WorkspaceSecurity.jsx`
- Role selector (Employee, Manager, HR Admin, System)
- Permission matrix: which roles can read/write which data
- Data access scope selector

#### Test Tab — `WorkspaceTest.jsx`
- **Run Scenario** button — simulates the app's trigger → workflow → action flow
- **Test Results** — pass/fail with details
- **Workflow Trace** — step-by-step execution visualization
- **API Mapping Test** — send sample data, verify transformation
- **Logs viewer** — execution logs

#### Release Tab — `WorkspaceRelease.jsx`
- **Conformance Checks** — automated validation:
  - ✅ App name configured
  - ✅ At least one module active
  - ✅ Security scan passed
  - ✅ API compliance verified
  - ✅ All business actions mapped
- **Package Summary** — what's in the UXP
- **Version** — semver selector
- **Publish** button → creates UXP, pushes to App Repository (Dev)

---

### Phase 5: Context & Data Model Enhancements

#### [MODIFY] [AppContext.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/context/AppContext.jsx)

Enhanced app model:

```js
{
  // Identity
  name, description, type, version, status, environment,

  // Collaboration
  collaborators: [{ name, role, workbench: 'low-code'|'fair-code'|'pro-code' }],

  // UI
  uiSlots: [{ slotId, config: { fields: [], submitAction } }],

  // Data
  selectedModels: ['employee', 'timeoff'],
  customTables: [{ name: 'ext.BenefitsSelection', fields: [...] }],
  queries: [{ id, name, model, filters: [], fields: [] }],
  formulas: [{ id, name, expression, targetField }],

  // Logic
  triggers: ['event', 'ui-action', 'schedule', 'api'],
  subscribedEvents: ['timeoff.requested'],
  workflows: [{
    id, name, trigger, steps: [
      { type: 'query', config: { model, filters } },
      { type: 'condition', config: { expression, trueBranch, falseBranch } },
      { type: 'action', config: { actionId, inputMapping } },
      { type: 'notify', config: { to, template } },
      { type: 'error', config: { retries, escalateTo } },
    ]
  }],

  // Integrations
  selectedAPIs: ['employee-api', 'benefits-api'],
  businessActions: [{
    id, name, apiId, endpoint,
    inputMapping: { uiField → apiField },
    outputMapping: { apiField → appField },
  }],

  // Security
  securityRoles: ['Employee', 'Manager', 'HR Admin'],
  permissions: { read: [...], write: [...] },

  // Test & Release
  testResults: [{ scenario, status, timestamp, details }],
  conformanceReport: { passed: true, checks: [...] },
  uxpArtifacts: ['ui-registrations.json', 'workflow.json', 'action-catalog.json'],
}
```

New context functions:
- `addWorkflow()`, `updateWorkflow()`, `removeWorkflow()`
- `addBusinessAction()`, `updateBusinessAction()`
- `addQuery()`, `addFormula()`
- `runConformanceCheck()` — validates all required fields
- `publishToAppRepo()` — creates UXP, bumps version, sets status

#### Updated platform data for HCM use cases:

```js
// Additional events for Fair-Code use cases
platformEvents = [
  ...existing,
  { id: 'leave.request.created', name: 'Leave Request Created', category: 'Leave' },
  { id: 'case.created', name: 'HR Case Created', category: 'HR Cases' },
  { id: 'candidate.submitted', name: 'External Candidate Submitted', category: 'Recruiting' },
  { id: 'benefits.election.submitted', name: 'Benefits Election Submitted', category: 'Benefits' },
];

// Additional APIs
platformAPIs = [
  ...existing,
  { id: 'vendor-benefits-api', name: 'Vendor Benefits API', type: 'External', endpoints: 8 },
  { id: 'ats-webhook-api', name: 'ATS Webhook API', type: 'External', endpoints: 4 },
  { id: 'hr-cases-api', name: 'HR Cases API', type: 'UKG Core', endpoints: 12 },
];
```

---

### Phase 6: Page Wiring & Polish

#### [MODIFY] [Packages.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Packages.jsx)
- Show UXP packages with artifact list
- Display conformance status

#### [MODIFY] [AppRepository.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/AppRepository.jsx)
- Dev → Test → Prod pipeline with Promote button

#### [MODIFY] [Sidebar.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/components/layout/Sidebar.jsx)
- Rename "Workbench" → "App Workspace"
- Show active app indicator

---

## How a Fair-Code Builder Creates "Leave Balance Sync" End-to-End

This is the complete walkthrough of Use Case 1 through the Studio screens:

```mermaid
graph LR
    A[Dashboard] -->|Create App| B[Wizard]
    B -->|Step 1: Integration Template| B
    B -->|Step 4: Event Trigger| B
    B -->|Complete| C[App Workspace]
    C -->|Logic Tab| D[Subscribe to LeaveRequestCreated]
    D --> E[Build Workflow]
    E -->|Query| F[Get leave balances]
    F -->|Transform| G[Map to vendor schema]
    G -->|Action| H[Call SyncLeaveToVendor]
    H -->|Error path| I[Retry + Escalate]
    C -->|Integrations Tab| J[Create Business Action from Benefits API]
    J --> K[Map UKG fields → vendor fields]
    C -->|Test Tab| L[Run API mapping test]
    C -->|Release Tab| M[Conformance ✅ → Publish UXP]
    M --> N[App Repository: Dev]
    N -->|Promote| O[Test → Prod]
```

---

## Verification Plan

### Browser Tests
1. **Wizard → Workspace:** Create app from wizard, verify all selections carry through
2. **Tab Navigation:** All 8 tabs render, persona switch hides/shows correct tools
3. **Event Subscription:** Subscribe to event in Logic tab, verify it appears in workflow
4. **Business Action:** Create action in Integrations tab with field mapping
5. **Workflow Builder:** Build multi-step workflow (event → query → condition → action → notify)
6. **Test Runner:** Run scenario, see pass/fail results
7. **Publish Flow:** Conformance check → Publish → verify in Packages + App Repository
8. **Fair-Code Use Case:** Build "Leave Balance Sync" end-to-end

### Visual
- All buttons render correctly with inline icons
- Light theme consistent across all pages
- Responsive layout in workspace

> [!IMPORTANT]
> **Execution order:** Phase 1 (CSS) → Phase 2 (Wizard) → Phases 3+4+5 (Workspace + Tabs + Context together) → Phase 6 (Wiring).
> The Fair-Code use cases are the acceptance criteria — the implementation is done when a builder can create "Leave Balance Sync" end-to-end through the Studio UI.
