import { createContext, useContext, useState, useCallback } from 'react';

// ============================================================================
// App Templates — wizard-compatible
// ============================================================================
export const appTemplates = [
    {
        id: 'approval-app',
        name: 'Approval App',
        description: 'Request → Approve → Notify pattern for any approval process',
        icon: 'Workflow',
        category: 'workflow',
        popular: true,
        preConfig: {
            uiSlots: ['form', 'action'],
            selectedModels: ['employee', 'manager'],
            selectedAPIs: ['employee-api'],
            triggers: ['ui-action'],
            subscribedEvents: [],
        },
    },
    {
        id: 'case-app',
        name: 'Case App',
        description: 'HR case management with routing, SLA, and escalation',
        icon: 'ClipboardList',
        category: 'workflow',
        popular: true,
        preConfig: {
            uiSlots: ['form', 'page'],
            selectedModels: ['employee'],
            selectedAPIs: ['hr-cases-api'],
            triggers: ['event'],
            subscribedEvents: ['case.created'],
        },
    },
    {
        id: 'action-form',
        name: 'Business Action Form',
        description: 'Dynamic form to trigger specialized business logic',
        icon: 'FormInput',
        category: 'business-form',
        popular: true,
        preConfig: {
            uiSlots: ['form'],
            selectedModels: ['employee'],
            selectedAPIs: ['employee-api'],
            triggers: ['ui-action'],
            subscribedEvents: [],
        },
    },
    {
        id: 'data-builder',
        name: 'Data Model Builder',
        description: 'Create custom entities with validation and CSV import',
        icon: 'Database',
        category: 'data-model',
        popular: false,
        preConfig: {
            uiSlots: [],
            selectedModels: [],
            selectedAPIs: [],
            triggers: [],
            subscribedEvents: [],
        },
    },
    {
        id: 'integration-app',
        name: 'Integration App',
        description: 'Connect UKG with external systems via event-driven sync',
        icon: 'Globe',
        category: 'integration',
        popular: false,
        preConfig: {
            uiSlots: [],
            selectedModels: [],
            selectedAPIs: [],
            triggers: ['event'],
            subscribedEvents: [],
        },
    },
    {
        id: 'pro-sdk',
        name: 'Pro Code SDK App',
        description: 'Full SDK-based development with build and deploy pipeline',
        icon: 'Terminal',
        category: 'pro-code',
        popular: false,
        preConfig: {
            uiSlots: [],
            selectedModels: [],
            selectedAPIs: [],
            triggers: [],
            subscribedEvents: [],
            selectedSDK: 'node-sdk',
        },
    },
    {
        id: 'blank',
        name: 'Blank',
        description: 'Start from scratch — choose everything yourself',
        icon: 'Plus',
        category: 'custom',
        popular: false,
        preConfig: {
            uiSlots: [],
            selectedModels: [],
            selectedAPIs: [],
            triggers: [],
            subscribedEvents: [],
        },
    },
];
// ============================================================================
// App Types — drives adaptive tabs and wizard flow
// ============================================================================
export const APP_TYPES = {
    'business-form': {
        label: 'Business Action Form',
        icon: 'FormInput',
        description: 'UI-driven forms that trigger business actions',
        tabs: ['overview', 'ui', 'data', 'logic', 'integrations', 'security', 'test', 'release'],
    },
    'data-model': {
        label: 'Data Model Builder',
        icon: 'Database',
        description: 'Custom data models with CSV import and validation',
        tabs: ['overview', 'data', 'logic', 'security', 'test', 'release'],
    },
    'workflow': {
        label: 'Workflow Builder',
        icon: 'Workflow',
        description: 'Event-driven workflows with approvals and notifications',
        tabs: ['overview', 'logic', 'integrations', 'security', 'test', 'release'],
    },
    'integration': {
        label: 'Integration',
        icon: 'Globe',
        description: 'Connect UKG to external systems via APIs and events',
        tabs: ['overview', 'data', 'logic', 'integrations', 'security', 'test', 'release'],
    },
    'pro-code': {
        label: 'Pro Code App',
        icon: 'Terminal',
        description: 'Full SDK development — upload, build, and deploy',
        tabs: ['overview', 'sdks', 'data', 'integrations', 'security', 'test', 'release'],
    },
    'custom': {
        label: 'Custom App',
        icon: 'Sparkles',
        description: 'Start from scratch with full flexibility',
        tabs: ['overview', 'ui', 'data', 'logic', 'integrations', 'security', 'test', 'release'],
    },
};

// ============================================================================
// Platform SDKs — Pro-Code tab content
// ============================================================================
export const platformSDKs = [
    { id: 'java-sdk', name: 'UKG Java SDK', language: 'Java', version: '2.4.0', desc: 'Spring Boot starter for UKG APIs' },
    { id: 'node-sdk', name: 'UKG Node SDK', language: 'Node.js', version: '3.1.0', desc: 'Express/Fastify middleware for UKG APIs' },
    { id: 'python-sdk', name: 'UKG Python SDK', language: 'Python', version: '1.8.0', desc: 'Django/Flask integration for UKG APIs' },
    { id: 'dotnet-sdk', name: 'UKG .NET SDK', language: 'C#', version: '2.0.1', desc: 'ASP.NET Core package for UKG APIs' },
];

// ============================================================================
// Platform Data — Single source of truth for browsable assets
// ============================================================================
export const platformDataModels = [
    { id: 'employee', name: 'Employee', type: 'Core', fields: 42, desc: 'Employee master data', domain: 'workforce' },
    { id: 'manager', name: 'Manager', type: 'Core', fields: 18, desc: 'Manager relationships', domain: 'workforce' },
    { id: 'department', name: 'Department', type: 'Core', fields: 12, desc: 'Org structure', domain: 'workforce' },
    { id: 'job', name: 'Job', type: 'Core', fields: 15, desc: 'Job definitions', domain: 'workforce' },
    { id: 'timeoff', name: 'TimeOff Request', type: 'Core', fields: 20, desc: 'Leave requests', domain: 'time' },
    { id: 'payroll', name: 'Payroll', type: 'Core', fields: 32, desc: 'Compensation data', domain: 'payroll' },
    { id: 'benefit-enrollment', name: 'Benefit Enrollment', type: 'Core', fields: 18, desc: 'Benefit plan enrollments', domain: 'benefits' },
    { id: 'time-entry', name: 'Time Entry', type: 'Core', fields: 15, desc: 'Time punch records', domain: 'time' },
];

export const platformAPIs = [
    { id: 'employee-api', name: 'Employee Core API', endpoints: 24, type: 'UKG Core', desc: 'CRUD operations on employees', domain: 'workforce' },
    { id: 'time-api', name: 'Time & Attendance API', endpoints: 32, type: 'UKG Core', desc: 'Clock in/out, schedules', domain: 'time' },
    { id: 'payroll-api', name: 'Payroll API', endpoints: 18, type: 'UKG Core', desc: 'Pay statements, deductions', domain: 'payroll' },
    { id: 'benefits-api', name: 'Benefits Admin API', endpoints: 12, type: 'UKG Core', desc: 'Benefits enrollment & eligibility', domain: 'benefits' },
    { id: 'recruiting-api', name: 'Recruiting API', endpoints: 22, type: 'UKG Core', desc: 'Job postings & candidates', domain: 'talent' },
    { id: 'learning-api', name: 'Learning Management API', endpoints: 15, type: 'UKG Core', desc: 'Training & certifications', domain: 'learning' },
    { id: 'hr-cases-api', name: 'HR Cases API', endpoints: 12, type: 'UKG Core', desc: 'HR ticket management & routing', domain: 'workforce' },
    { id: 'vendor-benefits-api', name: 'Vendor Benefits API', endpoints: 8, type: 'External', desc: 'External benefits vendor sync' },
    { id: 'ats-webhook-api', name: 'ATS Webhook API', endpoints: 4, type: 'External', desc: 'External ATS candidate intake' },
    { id: 'slack-api', name: 'Slack', endpoints: 6, type: 'External', desc: 'Notifications & messaging' },
    { id: 'teams-api', name: 'Microsoft Teams', endpoints: 8, type: 'External', desc: 'Teams integration' },
];

export const platformEvents = [
    { id: 'employee.created', name: 'Employee Created', category: 'Employee', desc: 'New employee added to system' },
    { id: 'employee.updated', name: 'Employee Updated', category: 'Employee', desc: 'Employee data changed' },
    { id: 'employee.terminated', name: 'Employee Terminated', category: 'Employee', desc: 'Employment ended' },
    { id: 'timeoff.requested', name: 'TimeOff Requested', category: 'Time', desc: 'Leave request submitted' },
    { id: 'timeoff.approved', name: 'TimeOff Approved', category: 'Time', desc: 'Leave approved by manager' },
    { id: 'leave.request.created', name: 'Leave Request Created', category: 'Leave', desc: 'New leave request submitted' },
    { id: 'shift.started', name: 'Shift Started', category: 'Time', desc: 'Clock-in recorded' },
    { id: 'payroll.processed', name: 'Payroll Processed', category: 'Payroll', desc: 'Pay run completed' },
    { id: 'benefits.enrolled', name: 'Benefits Enrolled', category: 'Benefits', desc: 'Enrollment confirmed' },
    { id: 'benefits.election.submitted', name: 'Benefits Election Submitted', category: 'Benefits', desc: 'Employee submitted benefits choices' },
    { id: 'case.created', name: 'HR Case Created', category: 'HR Cases', desc: 'New HR ticket submitted' },
    { id: 'candidate.submitted', name: 'External Candidate Submitted', category: 'Recruiting', desc: 'ATS submitted new candidate' },
];

export const platformUISlots = [
    { id: 'panel', name: 'Side Panel', surfaces: ['Employee Profile', 'Manager Profile'] },
    { id: 'tile', name: 'Dashboard Tile', surfaces: ['Home Dashboard', 'Team Dashboard'] },
    { id: 'action', name: 'Action Button', surfaces: ['Profile Actions', 'List Actions'] },
    { id: 'page', name: 'Full Page', surfaces: ['Admin Console', 'Self-Service'] },
    { id: 'form', name: 'Form', surfaces: ['Modal', 'Inline', 'Page'] },
];

export const triggerTypes = [
    { id: 'ui-action', name: 'UI Action', desc: 'User clicks a button or submits a form', icon: 'MousePointer' },
    { id: 'event', name: 'Platform Event', desc: 'Triggered by a system event from the catalog', icon: 'Zap' },
    { id: 'schedule', name: 'Schedule', desc: 'Runs on a recurring schedule (daily, weekly)', icon: 'Clock' },
    { id: 'api', name: 'API Trigger', desc: 'Called by an external system via webhook/API', icon: 'Globe' },
];

// ============================================================================
// Sample deployed apps
// ============================================================================
const initialDeployedApps = [
    {
        id: 'app-pto-automation',
        name: 'PTO Automation Suite',
        description: 'Automated PTO approval workflows and balance notifications',
        type: 'ui',
        version: '1.2.0',
        status: 'deployed',
        environment: 'production',
        createdAt: '2025-11-15',
        updatedAt: '2026-01-20',
        selectedModels: ['employee', 'timeoff'],
        selectedAPIs: ['employee-api', 'time-api'],
        subscribedEvents: ['timeoff.requested', 'timeoff.approved'],
        uiSlots: ['form', 'action'],
        triggers: ['event', 'ui-action'],
        customTables: [],
        workflows: [
            {
                id: 'wf-1', name: 'Approve PTO', trigger: 'timeoff.requested', steps: [
                    { id: 's1', type: 'condition', label: 'Check Balance', config: { expression: 'requested <= balance' } },
                    { id: 's2', type: 'action', label: 'Auto Approve', config: { actionId: 'approve-pto' } },
                    { id: 's3', type: 'notify', label: 'Notify Employee', config: { to: 'requester', template: 'PTO Approved' } },
                ]
            },
        ],
        businessActions: [],
        queries: [],
        formulas: [],
        collaborators: [
            { name: 'Nina', role: 'Admin', workbench: 'low-code' },
            { name: 'Rahul', role: 'Builder', workbench: 'fair-code' },
        ],
        securityRoles: ['Employee', 'Manager'],
        permissions: {},
        testResults: [],
        conformanceReport: null,
        components: { workflows: 3, events: 2, uiSlots: 1 },
        environments: { dev: 'deployed', test: 'deployed', prod: 'deployed' },
        tier: 'B',
        author: 'Internal IT',
    },
    {
        id: 'app-onboarding',
        name: 'New Hire Onboarding',
        description: 'Streamlined onboarding with automated task assignments',
        type: 'ui',
        version: '2.0.1',
        status: 'deployed',
        environment: 'production',
        createdAt: '2025-08-10',
        updatedAt: '2026-02-01',
        selectedModels: ['employee', 'manager', 'department'],
        selectedAPIs: ['employee-api', 'slack-api'],
        subscribedEvents: ['employee.created'],
        uiSlots: ['form', 'panel'],
        triggers: ['event'],
        customTables: [],
        workflows: [
            {
                id: 'wf-2', name: 'Onboard New Hire', trigger: 'employee.created', steps: [
                    { id: 's1', type: 'action', label: 'Create Task List', config: {} },
                    { id: 's2', type: 'notify', label: 'Notify Manager', config: { to: 'manager', template: 'New Hire Joined' } },
                    { id: 's3', type: 'notify', label: 'Slack Welcome', config: { to: 'slack-channel', template: 'Welcome!' } },
                ]
            },
        ],
        businessActions: [],
        queries: [],
        formulas: [],
        collaborators: [
            { name: 'Nina', role: 'Admin', workbench: 'low-code' },
        ],
        securityRoles: ['Employee', 'Manager', 'HR Admin'],
        permissions: {},
        testResults: [],
        conformanceReport: null,
        components: { workflows: 5, events: 4, uiSlots: 2, tools: 1 },
        environments: { dev: 'deployed', test: 'deployed', prod: 'deployed' },
        tier: 'B',
        author: 'HR Technology',
    },
    {
        id: 'app-payroll-insights',
        name: 'Payroll Insights Dashboard',
        description: 'Advanced payroll analytics with customizable dashboards',
        type: 'ui',
        version: '0.9.0',
        status: 'draft',
        environment: 'development',
        createdAt: '2026-01-05',
        updatedAt: '2026-02-05',
        selectedModels: ['payroll', 'employee'],
        selectedAPIs: ['payroll-api'],
        subscribedEvents: [],
        uiSlots: ['tile'],
        triggers: ['ui-action'],
        customTables: [],
        workflows: [],
        businessActions: [],
        queries: [],
        formulas: [],
        collaborators: [
            { name: 'Priya', role: 'Engineer', workbench: 'pro-code' },
        ],
        securityRoles: ['HR Admin'],
        permissions: {},
        testResults: [],
        conformanceReport: null,
        components: { uiSlots: 4 },
        environments: { dev: 'deployed', test: 'pending', prod: 'not-deployed' },
        tier: 'A',
        author: 'Analytics Team',
    },
];

// ============================================================================
// Default new app shape
// ============================================================================
const makeNewApp = (overrides = {}) => ({
    id: `app-${Date.now()}`,
    name: '',
    description: '',
    type: 'ui',
    version: '0.1.0',
    status: 'draft',
    environment: 'development',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
    selectedModels: [],
    selectedAPIs: [],
    subscribedEvents: [],
    uiSlots: [],
    triggers: [],
    customTables: [],
    workflows: [],
    businessActions: [],
    queries: [],
    formulas: [],
    collaborators: [{ name: 'You', role: 'Admin', workbench: 'fair-code' }],
    securityRoles: ['Employee', 'Manager'],
    permissions: {},
    testResults: [],
    conformanceReport: null,
    components: {},
    environments: { dev: 'not-deployed', test: 'not-deployed', prod: 'not-deployed' },
    tier: 'B',
    author: 'You',
    ...overrides,
});

// ============================================================================
// Context
// ============================================================================
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
    const [apps, setApps] = useState(initialDeployedApps);
    const [currentAppId, setCurrentAppId] = useState(null);
    const [activeWorkbench, setActiveWorkbench] = useState('fair-code'); // low-code | fair-code | pro-code

    const currentApp = apps.find(a => a.id === currentAppId) || null;

    // Create a new blank app
    const createApp = useCallback((overrides = {}) => {
        const newApp = makeNewApp(overrides);
        setApps(prev => [newApp, ...prev]);
        setCurrentAppId(newApp.id);
        return newApp.id;
    }, []);

    // Create from wizard data
    const createFromWizard = useCallback((wizardData) => {
        const newApp = makeNewApp({
            name: wizardData.name || wizardData.templateName || '',
            description: wizardData.description || '',
            type: wizardData.type || 'ui',
            uiSlots: wizardData.uiSlots || [],
            selectedModels: wizardData.selectedModels || [],
            selectedAPIs: wizardData.selectedAPIs || [],
            triggers: wizardData.triggers || [],
            subscribedEvents: wizardData.subscribedEvents || [],
            collaborators: wizardData.collaborators || [{ name: 'You', role: 'Admin', workbench: 'fair-code' }],
        });
        setApps(prev => [newApp, ...prev]);
        setCurrentAppId(newApp.id);
        return newApp.id;
    }, []);

    // Create from template (quick path from dashboard)
    const createFromTemplate = useCallback((template) => {
        const newApp = makeNewApp({
            name: template.name,
            description: template.description,
            type: template.preConfig.type,
            uiSlots: [...(template.preConfig.uiSlots || [])],
            selectedModels: [...(template.preConfig.selectedModels || [])],
            selectedAPIs: [...(template.preConfig.selectedAPIs || [])],
            triggers: [...(template.preConfig.triggers || [])],
            subscribedEvents: [...(template.preConfig.subscribedEvents || [])],
        });
        setApps(prev => [newApp, ...prev]);
        setCurrentAppId(newApp.id);
        return newApp.id;
    }, []);

    // Update current app
    const updateApp = useCallback((updates) => {
        if (!currentAppId) return;
        setApps(prev => prev.map(app =>
            app.id === currentAppId
                ? { ...app, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
                : app
        ));
    }, [currentAppId]);

    // Save
    const saveApp = useCallback(() => {
        if (!currentAppId) return;
        updateApp({ status: currentApp?.status === 'deployed' ? 'deployed' : 'draft' });
        return true;
    }, [currentAppId, currentApp, updateApp]);

    // Add workflow
    const addWorkflow = useCallback((workflow) => {
        if (!currentAppId || !currentApp) return;
        const wf = { id: `wf-${Date.now()}`, steps: [], ...workflow };
        updateApp({ workflows: [...(currentApp.workflows || []), wf] });
        return wf.id;
    }, [currentAppId, currentApp, updateApp]);

    // Update workflow
    const updateWorkflow = useCallback((wfId, updates) => {
        if (!currentApp) return;
        updateApp({
            workflows: (currentApp.workflows || []).map(wf =>
                wf.id === wfId ? { ...wf, ...updates } : wf
            ),
        });
    }, [currentApp, updateApp]);

    // Add business action
    const addBusinessAction = useCallback((action) => {
        if (!currentApp) return;
        const ba = { id: `ba-${Date.now()}`, inputMapping: {}, outputMapping: {}, ...action };
        updateApp({ businessActions: [...(currentApp.businessActions || []), ba] });
        return ba.id;
    }, [currentApp, updateApp]);

    // Add query
    const addQuery = useCallback((query) => {
        if (!currentApp) return;
        const q = { id: `q-${Date.now()}`, filters: [], fields: [], ...query };
        updateApp({ queries: [...(currentApp.queries || []), q] });
        return q.id;
    }, [currentApp, updateApp]);

    // Add formula
    const addFormula = useCallback((formula) => {
        if (!currentApp) return;
        const f = { id: `f-${Date.now()}`, ...formula };
        updateApp({ formulas: [...(currentApp.formulas || []), f] });
        return f.id;
    }, [currentApp, updateApp]);

    // Run conformance check (simulated)
    const runConformanceCheck = useCallback(() => {
        if (!currentApp) return null;
        const checks = [
            { name: 'App name configured', passed: !!currentApp.name },
            { name: 'At least one module active', passed: (currentApp.uiSlots.length + currentApp.workflows.length + currentApp.subscribedEvents.length) > 0 },
            { name: 'Security scan', passed: currentApp.securityRoles.length > 0 },
            { name: 'API compliance', passed: true },
            { name: 'Business actions mapped', passed: (currentApp.businessActions || []).every(ba => ba.apiId) },
        ];
        const report = { passed: checks.every(c => c.passed), checks, timestamp: new Date().toISOString() };
        updateApp({ conformanceReport: report });
        return report;
    }, [currentApp, updateApp]);

    // Deploy / Build
    const deployApp = useCallback(() => {
        if (!currentAppId || !currentApp) return;
        const components = {};
        if (currentApp.subscribedEvents.length > 0) components.events = currentApp.subscribedEvents.length;
        if (currentApp.uiSlots.length > 0) components.uiSlots = currentApp.uiSlots.length;
        if (currentApp.selectedAPIs.length > 0) components.apis = currentApp.selectedAPIs.length;
        if ((currentApp.workflows || []).length > 0) components.workflows = currentApp.workflows.length;
        if ((currentApp.businessActions || []).length > 0) components.actions = currentApp.businessActions.length;

        updateApp({
            status: 'deployed',
            environment: 'development',
            components,
            environments: { dev: 'deployed', test: 'not-deployed', prod: 'not-deployed' },
        });
        return true;
    }, [currentAppId, currentApp, updateApp]);

    // Publish to App Repository
    const publishToAppRepo = useCallback(() => {
        if (!currentApp) return;
        const conformance = runConformanceCheck();
        if (!conformance?.passed) return { success: false, reason: 'Conformance check failed' };

        const [major, minor, patch] = currentApp.version.split('.').map(Number);
        const newVersion = `${major}.${minor}.${patch + 1}`;

        updateApp({
            version: newVersion,
            status: 'deployed',
            environments: { dev: 'deployed', test: 'not-deployed', prod: 'not-deployed' },
        });
        return { success: true, version: newVersion };
    }, [currentApp, runConformanceCheck, updateApp]);

    // Promote app to next environment
    const promoteApp = useCallback((appId, targetEnv) => {
        setApps(prev => prev.map(app => {
            if (app.id !== appId) return app;
            const envs = { ...app.environments };
            envs[targetEnv] = 'deployed';
            return { ...app, environments: envs, updatedAt: new Date().toISOString().split('T')[0] };
        }));
    }, []);

    // Open an existing app
    const openApp = useCallback((appId) => {
        setCurrentAppId(appId);
    }, []);

    return (
        <AppContext.Provider value={{
            apps,
            currentApp,
            currentAppId,
            createApp,
            createFromWizard,
            createFromTemplate,
            updateApp,
            saveApp,
            addWorkflow,
            updateWorkflow,
            addBusinessAction,
            addQuery,
            addFormula,
            runConformanceCheck,
            deployApp,
            publishToAppRepo,
            promoteApp,
            openApp,
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useAppContext must be used within AppProvider');
    return ctx;
};

export default AppContext;
