# UKG Studio — Implementation Plan V2

## Goal

Incremental improvements to enhance flow, introduce app-type-aware templates, adapt the workspace per app type, remove the persona switcher, enhance Registry with Agentic Skills/Tools, and add a Pro Code SDK app type. **No v1 functionality is removed — everything is improved.**

---

## Requirements Summary

| # | Requirement | Key Idea |
|---|-------------|----------|
| 1 | **Business Action Form templates** | Apps that use forms to store/read data, save to custom tables, trigger workflows or call APIs |
| 2 | **Data Model Builder template** | Build representable UI from multiple data objects + custom tables with CSV import |
| 3 | **Workflow Builder template** | Headless (no UI), triggered by event subscription, business process workflows |
| 4 | **Registry: Agentic Skills & Tools** | Registry as the building-block marketplace — add Skills and Tools categories |
| 5 | **Adaptive workspace tabs** | Not all apps need all tabs — show relevant tabs based on app type. Dashboard segregates templates by category. Generic/Custom app option. |
| 6 | **Remove persona switcher** | Drop Low-Code / Fair-Code / Pro-Code distinction from Workbench header |
| 7 | **Pro Code SDK app type** | New app type: download SDKs, develop locally, upload via Studio, trigger build & deploy |

---

## V1 Continuity Check

Every feature from V1 is preserved. The persona switcher is the only removal (per req #6), but its **gated tools are now shown unconditionally** — builders get more, not less.

| V1 Feature | V2 Status | Notes |
|---|---|---|
| CSS button fix (inline-flex base) | ✅ Preserved | Already executed, V2 doesn't touch |
| 5-step Create App Wizard | ✅ Preserved + enhanced | Steps adapt per app type (Phase 4) |
| Tab-based workspace (8 tabs) | ✅ Preserved + enhanced | Tabs are now dynamic per app type |
| Persona workbench switcher | ❌ Removed (req #6) | All tools always visible instead |
| Query Builder (Data tab) | ✅ Preserved | Was Fair-Code only → now always shown |
| Formula/Expression Editor (Data tab) | ✅ Preserved | Was Fair-Code only → now always shown |
| Workflow Builder + all blocks | ✅ Preserved | Full block set (Condition, Timer, Error Path etc.) always shown |
| Business Action Creator (Integrations) | ✅ Preserved | Was Fair-Code only → now always shown |
| API Catalog (Integrations tab) | ✅ Preserved | Was filtered by persona → now shows all |
| Event Subscription (Logic tab) | ✅ Preserved | Unchanged |
| Custom Table Designer (Data tab) | ✅ Preserved + enhanced | Adds CSV import (Phase 3D) |
| Test Runner (Run Scenario, trace) | ✅ Preserved | Unchanged |
| Release/Conformance checks | ✅ Preserved | Unchanged |
| 5 HCM use cases (Leave Sync, Case Routing, etc.) | ✅ All still work | Tools no longer gated |
| HCM events & APIs in AppContext | ✅ Preserved | Unchanged |
| App model (workflows, businessActions, queries) | ✅ Preserved | Unchanged |
| Context functions (addWorkflow, runConformance) | ✅ Preserved | Unchanged |
| Packages page → wizard link | ✅ Preserved | Unchanged |
| AppRepository pipeline (Dev→Test→Prod) | ✅ Preserved | Unchanged |
| Sidebar "App Workspace" + green dot | ✅ Preserved | Unchanged |

---

## Proposed Changes

### Phase 1: App Type System & Template Categorization

> [!IMPORTANT]
> This is the **foundation** — every other phase depends on the app type system.

#### [MODIFY] [AppContext.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/context/AppContext.jsx)

1. Define an `APP_TYPES` constant with metadata per type:

```js
export const APP_TYPES = {
  'business-form':    { label: 'Business Action Form', icon: 'FormInput',  tabs: ['overview','ui','data','logic','integrations','security','test','release'] },
  'data-model':       { label: 'Data Model Builder',   icon: 'Database',   tabs: ['overview','data','ui','integrations','security','test','release'] },
  'workflow':         { label: 'Workflow Builder',      icon: 'Workflow',   tabs: ['overview','logic','integrations','security','test','release'] },
  'integration':      { label: 'Integration App',      icon: 'Globe',      tabs: ['overview','integrations','logic','security','test','release'] },
  'pro-code':         { label: 'Pro Code App',          icon: 'Terminal',   tabs: ['overview','sdks','security','test','release'] },
  'custom':           { label: 'Custom App',            icon: 'Sparkles',   tabs: ['overview','ui','data','logic','integrations','security','test','release'] },
};
```

2. Update `appTemplates` — rewrite with category grouping and richer `preConfig`:

| Template | Type | Category |
|----------|------|----------|
| Approval App | `business-form` | Business Forms |
| Case App | `business-form` | Business Forms |
| Data Dashboard | `data-model` | Data Model Builder |
| Process Automation | `workflow` | Workflow Builder |
| Integration App | `integration` | Integration |
| Pro Code App | `pro-code` | Pro Code |
| Custom App | `custom` | Custom |

3. Add `sdks` array to platform data:

```js
export const platformSDKs = [
  { id: 'app-sdk', name: 'App Development SDK', version: '3.2.0', desc: 'Core SDK for building UKG extensions', lang: 'TypeScript' },
  { id: 'ui-kit', name: 'UI Extension Kit', version: '2.1.0', desc: 'React component library for UKG UI slots', lang: 'React' },
  { id: 'integration-sdk', name: 'Integration SDK', version: '1.5.0', desc: 'SDK for event-driven integrations', lang: 'Node.js' },
  { id: 'testing-sdk', name: 'Testing SDK', version: '1.0.0', desc: 'Test harness and mocks for local dev', lang: 'TypeScript' },
];
```

4. Remove `activeWorkbench` / `setActiveWorkbench` state — persona switcher goes away.

---

### Phase 2: Dashboard Template Segregation

#### [MODIFY] [Dashboard.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Dashboard.jsx)

- Group templates into **category sections** instead of a flat grid:
  - **Business Action Forms** — Approval App, Case App
  - **Data Model Builder** — Data Dashboard
  - **Workflow Builder** — Process Automation
  - **Integration** — Integration App
  - **Pro Code** — Pro Code App
- Each section is a collapsible card with icon, title, and 1-line description
- Add a **"Custom App"** card at the bottom for users unsatisfied with predefined options
- Each template card shows: icon, name, description, app type badge
- Quick Access links remain (Data Models, APIs, Events, UI Slots)

---

### Phase 3: Adaptive Workspace Tabs

#### [MODIFY] [Workbench.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Workbench.jsx)

**A. Remove Persona Switcher**
- Delete `WORKBENCHES` constant
- Remove workbench dropdown from header
- Remove all `workbench === 'low-code'` / `'fair-code'` conditional logic
- Show **all** workflow blocks unconditionally (the full set from current Fair-Code)
- All API catalog items shown (no filtering by "Approved Connectors")

**B. Dynamic Tabs from App Type**
- Replace static `TABS` array with a lookup from `APP_TYPES[currentApp.type].tabs`
- Each app type only shows relevant tabs:
  - `workflow` type → hides UI tab (headless)
  - `pro-code` type → shows new **SDKs** tab instead of UI/Data/Logic
  - `data-model` type → emphasizes Data tab, adds CSV import
  - `business-form` → full tabs (current behavior)

**C. New SDKs Tab** (for `pro-code` apps only)
- Lists available SDKs from `platformSDKs`
- "Download SDK" button per SDK
- "Upload Code" section — drag-drop area for uploading a zip/tar.gz
- "Build & Deploy" button that triggers build pipeline
- Build status indicator (idle / building / success / failed)
- Uploaded packages list with version, timestamp, status

**D. Data Tab Enhancement** (for `data-model` apps)
- Add **"Import from CSV"** button alongside custom table designer
- CSV import flow: pick file → preview columns → map to fields → confirm
- Visual data model diagram placeholder showing table relationships

---

### Phase 4: Wizard Flow Updates

#### [MODIFY] [CreateAppWizard.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/CreateAppWizard.jsx)

- **Step 1 (Template)** — Show templates grouped by category (matching Dashboard layout)
- **Adaptive Steps** — Based on selected app type, skip irrelevant steps:
  - `workflow` type → skip UI Surfaces step (step 2)
  - `pro-code` type → skip UI Surfaces, Data Sources, Triggers (go straight to Team)
  - `data-model` type → add a CSV import option in the Data step
- **Step 5 (Team)** — Remove the workbench persona dropdown (was `low-code / fair-code / pro-code`), replace with simple role selector (Admin / Builder / Viewer)
- For **Pro Code** type template → show SDK selection checklist in place of Data step

---

### Phase 5: Registry Enhancement

#### [MODIFY] [hcmMockData.js](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/data/hcmMockData.js)

The Registry already has Skills (`hcmSkills`) and Tools (`hcmTools`) — they are already shown. Additions:

- Add new **Agentic Workflow Skills**: 
  - `skill-case-router` — "Case Routing Agent" — auto-routes HR cases by topic + priority
  - `skill-compliance-checker` — "Compliance Checker" — validates policy rules against employee data

- Add new **Agentic Tools**:
  - `tool-csv-importer` — "CSV Data Importer" — imports CSV data into custom tables
  - `tool-workflow-executor` — "Workflow Executor" — runs a workflow step-by-step with audit trail

#### [MODIFY] [Registry.jsx](file:///Users/niranjanmandal/niranjan_wrk/ext-studio/src/pages/Registry.jsx)

- Add **"SDKs"** category tab to the Registry for browsability
- In `handleUseInWorkbench`, add handling for `skill` and `tool` asset types — add them to the current app's assets

---

## Verification Plan

### Automated (Browser tests via subagent)

1. **Dashboard** — templates appear grouped by category; "Custom App" option visible
2. **Wizard** — selecting Workflow Builder skips UI step; selecting Pro Code goes to SDK + Team only
3. **Workbench** — persona dropdown removed from header; tabs adapt to app type
4. **Pro Code flow** — create Pro Code app → workspace shows SDKs tab → download/upload/build visible
5. **Workflow flow** — create Workflow → workspace hides UI tab, Logic tab shows event subscriptions
6. **Data Model flow** — create Data Model app → workspace shows CSV import option
7. **Registry** — Skills, Tools, and SDKs tabs visible; adding a skill to an app works

### Manual
- User spot-check of visual design and flow continuity
