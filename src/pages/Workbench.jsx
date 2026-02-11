import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles, Database, Globe, Zap, Layout, Workflow, Package, Shield, FlaskConical, Rocket,
    Plus, Search, Check, X, ArrowRight, Save, Play, ChevronDown, ChevronRight, Users,
    CheckCircle, AlertCircle, XCircle, Table2, ExternalLink, Eye, Trash2, Upload, Download,
    PanelLeft, LayoutDashboard, MousePointer, PanelTop, FormInput,
    Type, Hash, List, ToggleLeft, Calendar, Link2, DollarSign, Clock,
    GitBranch, Terminal, Bug, Settings, RefreshCw, FileJson, FileUp,
} from 'lucide-react';
import {
    useAppContext, APP_TYPES, platformSDKs,
    platformDataModels, platformAPIs, platformEvents, platformUISlots,
} from '../context/AppContext';

// ============================================================================
// CONSTANTS
// ============================================================================
// All available tabs — filtered per app type via APP_TYPES
const ALL_TABS = {
    overview: { id: 'overview', label: 'Overview', icon: Sparkles },
    ui: { id: 'ui', label: 'UI', icon: Layout },
    data: { id: 'data', label: 'Data', icon: Database },
    logic: { id: 'logic', label: 'Logic', icon: Workflow },
    integrations: { id: 'integrations', label: 'Integrations', icon: Globe },
    security: { id: 'security', label: 'Security', icon: Shield },
    test: { id: 'test', label: 'Test', icon: FlaskConical },
    release: { id: 'release', label: 'Release', icon: Rocket },
    sdks: { id: 'sdks', label: 'SDKs', icon: Terminal },
};

const slotIcons = { panel: PanelLeft, tile: LayoutDashboard, action: MousePointer, page: PanelTop, form: FormInput };
const fieldTypes = [
    { type: 'Text', icon: Type }, { type: 'Number', icon: Hash }, { type: 'Choice', icon: List },
    { type: 'Boolean', icon: ToggleLeft }, { type: 'Date', icon: Calendar },
    { type: 'Reference', icon: Link2 }, { type: 'Currency', icon: DollarSign },
];

// All workflow blocks — no persona gating
const WORKFLOW_BLOCKS = [
    { type: 'approve', label: 'Approve', icon: CheckCircle, desc: 'Send for approval' },
    { type: 'notify', label: 'Notify', icon: Zap, desc: 'Send notification' },
    { type: 'create-record', label: 'Create Record', icon: Plus, desc: 'Create a new record' },
    { type: 'update-record', label: 'Update Record', icon: RefreshCw, desc: 'Update existing record' },
    { type: 'wait', label: 'Wait', icon: Clock, desc: 'Pause workflow execution' },
    { type: 'condition', label: 'Condition', icon: GitBranch, desc: 'If/else branching logic' },
    { type: 'query', label: 'Query', icon: Search, desc: 'Query data from models' },
    { type: 'transform', label: 'Transform', icon: RefreshCw, desc: 'Transform/map data' },
    { type: 'action', label: 'Business Action', icon: Globe, desc: 'Call a business action' },
    { type: 'error', label: 'Error Path', icon: AlertCircle, desc: 'Handle errors with retry' },
    { type: 'timer', label: 'Timer/SLA', icon: Clock, desc: 'SLA timer with escalation' },
    { type: 'code', label: 'Code Action', icon: Terminal, desc: 'Run custom function' },
    { type: 'debug', label: 'Debug', icon: Bug, desc: 'Debug breakpoint' },
];

// ============================================================================
// OVERVIEW TAB
// ============================================================================
const OverviewTab = ({ app }) => {
    const statItems = [
        { label: 'UI Slots', value: (app.uiSlots || []).length, icon: Layout },
        { label: 'Data Models', value: (app.selectedModels || []).length, icon: Database },
        { label: 'Workflows', value: (app.workflows || []).length, icon: Workflow },
        { label: 'Events', value: (app.subscribedEvents || []).length, icon: Zap },
        { label: 'Integrations', value: (app.selectedAPIs || []).length, icon: Globe },
        { label: 'Actions', value: (app.businessActions || []).length, icon: Play },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                {/* App Info */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-surface-900 mb-4">App Summary</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><span className="text-surface-400">Name</span><p className="font-medium text-surface-900">{app.name || 'Untitled'}</p></div>
                        <div><span className="text-surface-400">Type</span><p className="font-medium text-surface-900 capitalize">{app.type}</p></div>
                        <div><span className="text-surface-400">Version</span><p className="font-medium text-surface-900">{app.version}</p></div>
                        <div><span className="text-surface-400">Environment</span><p className="font-medium text-surface-900 capitalize">{app.environment}</p></div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                    {statItems.map(s => (
                        <div key={s.label} className="card p-4 text-center">
                            <s.icon className="w-5 h-5 text-primary-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-surface-900">{s.value}</div>
                            <div className="text-xs text-surface-400">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Collaborators */}
            <div className="card p-6">
                <h3 className="text-lg font-semibold text-surface-900 mb-4">Team</h3>
                <div className="space-y-3">
                    {(app.collaborators || []).map((c, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-xs font-bold">
                                {(c.name || '?')[0].toUpperCase()}
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-surface-900">{c.name}</div>
                                <div className="text-xs text-surface-400">{c.role}</div>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${c.workbench === 'pro-code' ? 'bg-purple-100 text-purple-700' :
                                c.workbench === 'fair-code' ? 'bg-blue-100 text-blue-700' :
                                    'bg-emerald-100 text-emerald-700'
                                }`}>{c.workbench}</span>
                        </div>
                    ))}
                </div>

                {/* Triggers */}
                <h3 className="text-lg font-semibold text-surface-900 mt-6 mb-3">Triggers</h3>
                <div className="flex flex-wrap gap-2">
                    {(app.triggers || []).map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 bg-surface-100 text-surface-600 rounded-full capitalize">{t.replace('-', ' ')}</span>
                    ))}
                    {(!app.triggers || app.triggers.length === 0) && <span className="text-xs text-surface-400">No triggers configured</span>}
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// UI TAB
// ============================================================================
const UITab = ({ app, updateApp }) => {
    const toggleSlot = (id) => {
        const current = app.uiSlots || [];
        updateApp({ uiSlots: current.includes(id) ? current.filter(s => s !== id) : [...current, id] });
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-surface-900 mb-1">UI Surfaces</h3>
                <p className="text-sm text-surface-500 mb-4">Select where your app appears in UKG</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {platformUISlots.map(slot => {
                        const Icon = slotIcons[slot.id] || Layout;
                        const selected = (app.uiSlots || []).includes(slot.id);
                        return (
                            <button key={slot.id} onClick={() => toggleSlot(slot.id)}
                                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${selected ? 'border-primary-500 bg-primary-50' : 'border-surface-200 bg-white hover:border-primary-300'
                                    }`}>
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-surface-900 text-sm">{slot.name}</h4>
                                    <p className="text-xs text-surface-400">{slot.surfaces.join(' • ')}</p>
                                </div>
                                {selected && <Check className="w-5 h-5 text-primary-500" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Form Builder Preview */}
            {(app.uiSlots || []).includes('form') && (
                <div className="card p-6">
                    <h3 className="font-semibold text-surface-900 mb-4">Form Builder</h3>
                    <div className="border border-dashed border-surface-300 rounded-xl p-8 text-center">
                        <FormInput className="w-8 h-8 text-surface-300 mx-auto mb-2" />
                        <p className="text-sm text-surface-400">Drag fields from the palette to build your form</p>
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                            {fieldTypes.map(f => (
                                <span key={f.type} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-100 rounded-lg text-xs text-surface-600 cursor-grab hover:bg-surface-200 transition-colors">
                                    <f.icon className="w-3 h-3" /> {f.type}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ============================================================================
// DATA TAB
// ============================================================================
const DataTab = ({ app, updateApp }) => {
    const [newTableName, setNewTableName] = useState('');
    const [showQueryBuilder, setShowQueryBuilder] = useState(false);
    const [queryModel, setQueryModel] = useState('');
    const [queryFilter, setQueryFilter] = useState('');

    const toggleModel = (id) => {
        const current = app.selectedModels || [];
        updateApp({ selectedModels: current.includes(id) ? current.filter(m => m !== id) : [...current, id] });
    };

    const createTable = () => {
        if (!newTableName.trim()) return;
        const tables = app.customTables || [];
        updateApp({ customTables: [...tables, { name: `ext.${newTableName}`, fields: [] }] });
        setNewTableName('');
    };

    return (
        <div className="space-y-6">
            {/* Core Models */}
            <div>
                <h3 className="text-lg font-semibold text-surface-900 mb-1">Core Data Models</h3>
                <p className="text-sm text-surface-500 mb-4">Browse and select UKG data objects</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {platformDataModels.map(model => {
                        const selected = (app.selectedModels || []).includes(model.id);
                        return (
                            <button key={model.id} onClick={() => toggleModel(model.id)}
                                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${selected ? 'border-primary-500 bg-primary-50' : 'border-surface-200 bg-white hover:border-primary-300'
                                    }`}>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                    <Database className="w-4 h-4" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-surface-900 text-sm">{model.name}</h4>
                                    <p className="text-xs text-surface-400">{model.fields} fields • {model.domain}</p>
                                </div>
                                {selected && <Check className="w-4 h-4 text-primary-500" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Custom Tables */}
            <div className="card p-6">
                <h3 className="font-semibold text-surface-900 mb-4">Custom Extension Tables</h3>
                {(app.customTables || []).length > 0 && (
                    <div className="space-y-2 mb-4">
                        {app.customTables.map((t, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
                                <Table2 className="w-4 h-4 text-primary-500" />
                                <span className="font-mono text-sm text-surface-700">{t.name}</span>
                                <span className="text-xs text-surface-400">{(t.fields || []).length} fields</span>
                            </div>
                        ))}
                    </div>
                )}
                <div className="flex gap-2">
                    <input value={newTableName} onChange={e => setNewTableName(e.target.value)}
                        placeholder="Table name (without ext. prefix)" className="input flex-1" />
                    <button onClick={createTable} className="btn-primary"><Plus className="w-4 h-4" /> Create</button>
                </div>
            </div>

            {/* Query Builder */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-surface-900">Query Builder</h3>
                </div>
                <div className="space-y-3">
                    <select value={queryModel} onChange={e => setQueryModel(e.target.value)}
                        className="input bg-white">
                        <option value="">SELECT * FROM ...</option>
                        {platformDataModels.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                    <input value={queryFilter} onChange={e => setQueryFilter(e.target.value)}
                        placeholder="WHERE condition (e.g., status = 'active')" className="input" />
                    {queryModel && (
                        <div className="p-3 bg-surface-50 rounded-lg font-mono text-sm text-surface-700">
                            SELECT * FROM {queryModel}{queryFilter ? ` WHERE ${queryFilter}` : ''}
                        </div>
                    )}
                </div>
            </div>

            {/* Formula / Expression Editor */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-surface-900">Formula / Expression Editor</h3>
                </div>
                <div className="space-y-3">
                    {(app.formulas || []).map((f, i) => (
                        <div key={i} className="flex items-center gap-2 p-3 bg-surface-50 rounded-lg">
                            <span className="font-mono text-sm text-primary-600">{f.name}:</span>
                            <span className="font-mono text-sm text-surface-700">{f.expression}</span>
                        </div>
                    ))}
                    <div className="p-4 border border-dashed border-surface-300 rounded-lg text-center">
                        <p className="text-sm text-surface-400">Add validation rules like <code className="bg-surface-100 px-1 rounded">amount &gt; 0</code> or <code className="bg-surface-100 px-1 rounded">required(name, email)</code></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// LOGIC TAB
// ============================================================================
const LogicTab = ({ app, updateApp, addWorkflow }) => {
    const [showNewWf, setShowNewWf] = useState(false);
    const [newWfName, setNewWfName] = useState('');
    const [newWfTrigger, setNewWfTrigger] = useState('');

    const toggleEvent = (id) => {
        const current = app.subscribedEvents || [];
        updateApp({ subscribedEvents: current.includes(id) ? current.filter(e => e !== id) : [...current, id] });
    };

    const createWorkflow = () => {
        if (!newWfName.trim()) return;
        addWorkflow({ name: newWfName, trigger: newWfTrigger, steps: [] });
        setNewWfName('');
        setNewWfTrigger('');
        setShowNewWf(false);
    };



    return (
        <div className="space-y-6">
            {/* Event Subscriptions */}
            <div>
                <h3 className="text-lg font-semibold text-surface-900 mb-1">Event Subscriptions</h3>
                <p className="text-sm text-surface-500 mb-4">Subscribe to platform events to trigger workflows</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {platformEvents.map(event => {
                        const selected = (app.subscribedEvents || []).includes(event.id);
                        return (
                            <button key={event.id} onClick={() => toggleEvent(event.id)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all ${selected ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-surface-200 hover:border-surface-300 text-surface-700'
                                    }`}>
                                <Zap className={`w-3.5 h-3.5 flex-shrink-0 ${selected ? 'text-primary-500' : 'text-surface-400'}`} />
                                <div className="flex-1 min-w-0">
                                    <span className="font-medium">{event.name}</span>
                                    <span className="text-xs text-surface-400 block truncate">{event.desc}</span>
                                </div>
                                <span className="text-xs px-1.5 py-0.5 bg-surface-100 text-surface-500 rounded">{event.category}</span>
                                {selected && <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Workflows */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-surface-900">Workflows</h3>
                        <p className="text-sm text-surface-500">Build automated flows from events to actions</p>
                    </div>
                    <button onClick={() => setShowNewWf(true)} className="btn-primary">
                        <Plus className="w-4 h-4" /> New Workflow
                    </button>
                </div>

                {/* Existing workflows */}
                {(app.workflows || []).map((wf, i) => (
                    <div key={wf.id || i} className="card p-5 mb-3">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <h4 className="font-semibold text-surface-900">{wf.name}</h4>
                                <p className="text-xs text-surface-400">Trigger: {wf.trigger || 'Not set'}</p>
                            </div>
                            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">Draft</span>
                        </div>
                        {/* Steps */}
                        <div className="space-y-2">
                            {(wf.steps || []).map((step, si) => (
                                <div key={si} className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
                                    <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">{si + 1}</div>
                                    <span className="text-sm font-medium text-surface-700 capitalize">{step.label || step.type}</span>
                                    {step.config?.expression && <span className="font-mono text-xs text-surface-400">{step.config.expression}</span>}
                                </div>
                            ))}
                            {(wf.steps || []).length === 0 && (
                                <div className="p-4 border border-dashed border-surface-300 rounded-lg text-center text-sm text-surface-400">
                                    Drag workflow blocks here to build your flow
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {/* New workflow form */}
                {showNewWf && (
                    <div className="card p-5 border-primary-200">
                        <h4 className="font-semibold text-surface-900 mb-3">New Workflow</h4>
                        <div className="space-y-3">
                            <input value={newWfName} onChange={e => setNewWfName(e.target.value)}
                                placeholder="Workflow name" className="input" />
                            <select value={newWfTrigger} onChange={e => setNewWfTrigger(e.target.value)}
                                className="input bg-white">
                                <option value="">Select trigger event...</option>
                                {(app.subscribedEvents || []).map(eid => {
                                    const ev = platformEvents.find(e => e.id === eid);
                                    return <option key={eid} value={eid}>{ev?.name || eid}</option>;
                                })}
                            </select>
                            <div className="flex gap-2">
                                <button onClick={createWorkflow} className="btn-primary"><Plus className="w-4 h-4" /> Create</button>
                                <button onClick={() => setShowNewWf(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Workflow Blocks Palette */}
            <div className="card p-6">
                <h3 className="font-semibold text-surface-900 mb-3">Available Blocks</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                    {WORKFLOW_BLOCKS.map(b => (
                        <div key={b.type} className="flex items-center gap-2 p-3 bg-surface-50 rounded-lg cursor-grab hover:bg-surface-100 transition-colors">
                            <b.icon className="w-4 h-4 text-primary-500" />
                            <div>
                                <span className="text-sm font-medium text-surface-700">{b.label}</span>
                                <span className="text-xs text-surface-400 block">{b.desc}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// INTEGRATIONS TAB
// ============================================================================
const IntegrationsTab = ({ app, updateApp, addBusinessAction }) => {
    const [showNewAction, setShowNewAction] = useState(false);
    const [actionName, setActionName] = useState('');
    const [actionApiId, setActionApiId] = useState('');
    const [actionEndpoint, setActionEndpoint] = useState('');

    const toggleAPI = (id) => {
        const current = app.selectedAPIs || [];
        updateApp({ selectedAPIs: current.includes(id) ? current.filter(a => a !== id) : [...current, id] });
    };

    const createAction = () => {
        if (!actionName.trim() || !actionApiId) return;
        addBusinessAction({ name: actionName, apiId: actionApiId, endpoint: actionEndpoint });
        setActionName(''); setActionApiId(''); setActionEndpoint('');
        setShowNewAction(false);
    };

    const visibleAPIs = platformAPIs;

    return (
        <div className="space-y-6">
            {/* API Catalog */}
            <div>
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-surface-900">API Catalog</h3>
                </div>
                <p className="text-sm text-surface-500 mb-4">Browse and select APIs from the Registry</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {visibleAPIs.map(api => {
                        const selected = (app.selectedAPIs || []).includes(api.id);
                        return (
                            <button key={api.id} onClick={() => toggleAPI(api.id)}
                                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${selected ? 'border-primary-500 bg-primary-50' : 'border-surface-200 bg-white hover:border-primary-300'
                                    }`}>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                    <Globe className="w-4 h-4" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-surface-900 text-sm">{api.name}</h4>
                                    <p className="text-xs text-surface-400">{api.endpoints} endpoints • {api.type}</p>
                                </div>
                                {selected && <Check className="w-4 h-4 text-primary-500" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Business Actions */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-surface-900">Business Actions</h3>
                        <p className="text-sm text-surface-500">Create reusable actions from API endpoints</p>
                    </div>
                    <button onClick={() => setShowNewAction(true)} className="btn-primary">
                        <Plus className="w-4 h-4" /> New Action
                    </button>
                </div>

                {(app.businessActions || []).map((ba, i) => (
                    <div key={ba.id || i} className="card p-4 mb-3">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                                <Play className="w-4 h-4 text-primary-600" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-surface-900 text-sm">{ba.name}</h4>
                                <p className="text-xs text-surface-400">API: {platformAPIs.find(a => a.id === ba.apiId)?.name || ba.apiId} → {ba.endpoint || 'No endpoint'}</p>
                            </div>
                            <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">Mapped</span>
                        </div>
                    </div>
                ))}

                {showNewAction && (
                    <div className="card p-5 border-primary-200">
                        <h4 className="font-semibold text-surface-900 mb-3">Create Business Action</h4>
                        <div className="space-y-3">
                            <input value={actionName} onChange={e => setActionName(e.target.value)}
                                placeholder="Action name (e.g., SyncLeaveToVendor)" className="input" />
                            <select value={actionApiId} onChange={e => setActionApiId(e.target.value)}
                                className="input bg-white">
                                <option value="">Select API...</option>
                                {platformAPIs.map(api => <option key={api.id} value={api.id}>{api.name} ({api.type})</option>)}
                            </select>
                            <input value={actionEndpoint} onChange={e => setActionEndpoint(e.target.value)}
                                placeholder="Endpoint (e.g., POST /benefits/sync)" className="input" />

                            {/* Schema Mapper Preview */}
                            {actionApiId && (
                                <div className="p-4 bg-surface-50 rounded-lg">
                                    <h5 className="text-xs font-semibold text-surface-500 uppercase mb-2">Input/Output Mapping</h5>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <div className="text-xs text-surface-400 mb-1">Input (UKG → API)</div>
                                            <div className="space-y-1">
                                                {['employeeId', 'requestDate', 'amount'].map(f => (
                                                    <div key={f} className="flex items-center gap-2 text-xs">
                                                        <span className="font-mono text-primary-600">{f}</span>
                                                        <ArrowRight className="w-3 h-3 text-surface-300" />
                                                        <span className="font-mono text-surface-500">{f}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-surface-400 mb-1">Output (API → App)</div>
                                            <div className="space-y-1">
                                                {['status', 'confirmationId'].map(f => (
                                                    <div key={f} className="flex items-center gap-2 text-xs">
                                                        <span className="font-mono text-surface-500">{f}</span>
                                                        <ArrowRight className="w-3 h-3 text-surface-300" />
                                                        <span className="font-mono text-primary-600">{f}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-2">
                                <button onClick={createAction} className="btn-primary"><Plus className="w-4 h-4" /> Create Action</button>
                                <button onClick={() => setShowNewAction(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// ============================================================================
// SECURITY TAB
// ============================================================================
const SecurityTab = ({ app, updateApp }) => {
    const allRoles = ['Employee', 'Manager', 'HR Admin', 'System Admin', 'Payroll Admin'];
    const toggleRole = (role) => {
        const current = app.securityRoles || [];
        updateApp({ securityRoles: current.includes(role) ? current.filter(r => r !== role) : [...current, role] });
    };
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-surface-900 mb-1">Security Roles</h3>
                <p className="text-sm text-surface-500 mb-4">Which roles can access this app?</p>
                <div className="space-y-2">
                    {allRoles.map(role => {
                        const selected = (app.securityRoles || []).includes(role);
                        return (
                            <button key={role} onClick={() => toggleRole(role)}
                                className={`flex items-center gap-3 w-full p-4 rounded-lg border text-left transition-all ${selected ? 'border-primary-500 bg-primary-50' : 'border-surface-200 hover:border-surface-300'
                                    }`}>
                                <div className={`w-5 h-5 rounded flex items-center justify-center ${selected ? 'bg-primary-500' : 'border border-surface-300'}`}>
                                    {selected && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <Shield className="w-4 h-4 text-surface-400" />
                                <span className="font-medium text-surface-700">{role}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="card p-6">
                <h3 className="font-semibold text-surface-900 mb-4">Permission Matrix</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-surface-200">
                                <th className="text-left py-2 px-3 text-surface-500 font-medium">Resource</th>
                                {(app.securityRoles || []).map(r => <th key={r} className="text-center py-2 px-3 text-surface-500 font-medium">{r}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {['Read Data', 'Write Data', 'Run Workflows', 'Admin Settings'].map(perm => (
                                <tr key={perm} className="border-b border-surface-100">
                                    <td className="py-2 px-3 text-surface-700">{perm}</td>
                                    {(app.securityRoles || []).map(r => (
                                        <td key={r} className="text-center py-2 px-3">
                                            <input type="checkbox" defaultChecked={r === 'HR Admin' || r === 'System Admin' || perm === 'Read Data'} className="w-4 h-4 rounded border-surface-300 text-primary-500 focus:ring-primary-500" />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// TEST TAB
// ============================================================================
const TestTab = ({ app, updateApp }) => {
    const [running, setRunning] = useState(false);
    const [results, setResults] = useState(app.testResults || []);

    const runScenario = () => {
        setRunning(true);
        setTimeout(() => {
            const newResults = [
                { scenario: 'Event Trigger', status: (app.subscribedEvents || []).length > 0 ? 'pass' : 'fail', details: 'Verifying event subscriptions fire correctly', timestamp: new Date().toISOString() },
                { scenario: 'Workflow Execution', status: (app.workflows || []).length > 0 ? 'pass' : 'warn', details: 'Tracing workflow step execution', timestamp: new Date().toISOString() },
                { scenario: 'API Integration', status: (app.selectedAPIs || []).length > 0 ? 'pass' : 'fail', details: 'Testing API endpoint connectivity', timestamp: new Date().toISOString() },
                { scenario: 'Data Validation', status: 'pass', details: 'Schema validation passed', timestamp: new Date().toISOString() },
                { scenario: 'Security Check', status: (app.securityRoles || []).length > 0 ? 'pass' : 'warn', details: 'Role-based access verification', timestamp: new Date().toISOString() },
            ];
            setResults(newResults);
            updateApp({ testResults: newResults });
            setRunning(false);
        }, 2000);
    };

    const statusIcon = (s) => s === 'pass' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> :
        s === 'warn' ? <AlertCircle className="w-4 h-4 text-amber-500" /> :
            <XCircle className="w-4 h-4 text-red-500" />;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-surface-900">Test Runner</h3>
                    <p className="text-sm text-surface-500">Run scenarios to validate your app</p>
                </div>
                <button onClick={runScenario} disabled={running} className={`btn-primary ${running ? 'opacity-50' : ''}`}>
                    {running ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                    {running ? 'Running...' : 'Run Scenario'}
                </button>
            </div>

            {results.length > 0 ? (
                <div className="card divide-y divide-surface-100">
                    {results.map((r, i) => (
                        <div key={i} className="flex items-center gap-4 p-4">
                            {statusIcon(r.status)}
                            <div className="flex-1">
                                <h4 className="font-medium text-surface-900 text-sm">{r.scenario}</h4>
                                <p className="text-xs text-surface-400">{r.details}</p>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.status === 'pass' ? 'bg-emerald-100 text-emerald-700' :
                                r.status === 'warn' ? 'bg-amber-100 text-amber-700' :
                                    'bg-red-100 text-red-700'
                                }`}>{r.status.toUpperCase()}</span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card p-12 text-center">
                    <FlaskConical className="w-10 h-10 text-surface-300 mx-auto mb-3" />
                    <p className="text-surface-500">Click "Run Scenario" to test your app</p>
                </div>
            )}

            {/* Workflow Trace */}
            {(app.workflows || []).length > 0 && (
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-surface-900">Workflow Trace</h3>
                    </div>
                    {app.workflows.map(wf => (
                        <div key={wf.id} className="mb-3">
                            <h4 className="text-sm font-medium text-surface-700 mb-2">{wf.name}</h4>
                            <div className="flex items-center gap-2">
                                <span className="text-xs px-2 py-1 bg-surface-100 rounded">Trigger: {wf.trigger}</span>
                                {(wf.steps || []).map((s, i) => (
                                    <span key={i} className="flex items-center gap-1">
                                        <ArrowRight className="w-3 h-3 text-surface-300" />
                                        <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded">{s.label || s.type}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ============================================================================
// RELEASE TAB
// ============================================================================
const ReleaseTab = ({ app, onPublish, publishing }) => {
    const { runConformanceCheck } = useAppContext();
    const [report, setReport] = useState(app.conformanceReport);

    const handleCheck = () => {
        const r = runConformanceCheck();
        setReport(r);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-surface-900">Release</h3>
                    <p className="text-sm text-surface-500">Package your app and publish to App Repository</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Package Summary */}
                <div className="card p-6">
                    <h3 className="font-semibold text-surface-900 mb-4">Package Summary</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-surface-400">App Name</span><span className="font-medium text-surface-900">{app.name || 'Untitled'}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Version</span><span className="font-medium text-surface-900">{app.version}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Type</span><span className="font-medium text-surface-900 capitalize">{app.type}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Data Models</span><span className="font-medium text-surface-900">{(app.selectedModels || []).length}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">APIs</span><span className="font-medium text-surface-900">{(app.selectedAPIs || []).length}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Events</span><span className="font-medium text-surface-900">{(app.subscribedEvents || []).length}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Workflows</span><span className="font-medium text-surface-900">{(app.workflows || []).length}</span></div>
                        <div className="flex justify-between"><span className="text-surface-400">Business Actions</span><span className="font-medium text-surface-900">{(app.businessActions || []).length}</span></div>
                    </div>

                    {/* UXP Artifacts */}
                    <h4 className="font-medium text-surface-700 mt-6 mb-2 text-sm">UXP Artifacts</h4>
                    <div className="space-y-1">
                        {['ui-registrations.json', 'workflow.json', 'action-catalog.json', 'schema.json', 'policy.json'].map(f => (
                            <div key={f} className="flex items-center gap-2 text-xs p-2 bg-surface-50 rounded">
                                <FileJson className="w-3.5 h-3.5 text-primary-500" />
                                <span className="font-mono text-surface-600">{f}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Conformance */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-surface-900">Conformance Checks</h3>
                        <button onClick={handleCheck} className="btn-secondary">
                            <RefreshCw className="w-4 h-4" /> Run Checks
                        </button>
                    </div>

                    {report ? (
                        <div className="space-y-2">
                            {report.checks.map((c, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-surface-50">
                                    {c.passed ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-red-500" />}
                                    <span className="text-sm text-surface-700">{c.name}</span>
                                </div>
                            ))}
                            <div className={`mt-4 p-4 rounded-lg text-center font-medium ${report.passed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                                {report.passed ? '✅ All checks passed — ready to publish' : '❌ Some checks failed — fix issues before publishing'}
                            </div>
                        </div>
                    ) : (
                        <div className="p-8 text-center text-sm text-surface-400">
                            Run conformance checks before publishing
                        </div>
                    )}

                    {/* Publish Button */}
                    <button
                        onClick={onPublish}
                        disabled={publishing || (report && !report.passed)}
                        className={`w-full mt-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all ${publishing || (report && !report.passed) ? 'bg-surface-300 cursor-not-allowed' : 'bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 shadow-lg hover:shadow-xl'
                            }`}>
                        {publishing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                        {publishing ? 'Publishing...' : 'Publish to App Repository (Dev)'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// SDKs TAB (Pro-Code)
// ============================================================================
const SDKsTab = ({ app }) => {
    const [buildStatus, setBuildStatus] = useState('idle'); // idle | building | success | error

    const handleBuild = () => {
        setBuildStatus('building');
        setTimeout(() => setBuildStatus('success'), 3000);
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-surface-900 mb-1">SDK Development</h3>
                <p className="text-sm text-surface-500 mb-4">Upload your SDK package or browse available platform SDKs</p>
            </div>

            {/* Upload */}
            <div className="card p-6">
                <h3 className="font-semibold text-surface-900 mb-4">Upload SDK Package</h3>
                <div className="border-2 border-dashed border-surface-300 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-surface-300 mx-auto mb-3" />
                    <p className="text-sm text-surface-500 mb-1">Drag & drop your .zip or .tar.gz package here</p>
                    <p className="text-xs text-surface-400">Or click to browse files</p>
                </div>
            </div>

            {/* Build & Deploy */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-surface-900">Build & Deploy</h3>
                    <button onClick={handleBuild} disabled={buildStatus === 'building'}
                        className={`btn-primary ${buildStatus === 'building' ? 'opacity-50' : ''}`}>
                        {buildStatus === 'building' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
                        {buildStatus === 'building' ? 'Building...' : 'Build & Deploy'}
                    </button>
                </div>
                <div className="space-y-2">
                    {['Validate package', 'Install dependencies', 'Build artifacts', 'Deploy to sandbox'].map((step, i) => {
                        const done = buildStatus === 'success' || (buildStatus === 'building' && i < 2);
                        const active = buildStatus === 'building' && i === 2;
                        return (
                            <div key={step} className={`flex items-center gap-3 p-3 rounded-lg ${done ? 'bg-emerald-50' : active ? 'bg-primary-50' : 'bg-surface-50'}`}>
                                {done ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : active ? <RefreshCw className="w-4 h-4 text-primary-500 animate-spin" /> : <div className="w-4 h-4 rounded-full border border-surface-300" />}
                                <span className={`text-sm ${done ? 'text-emerald-700' : active ? 'text-primary-700' : 'text-surface-500'}`}>{step}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Available SDKs */}
            <div>
                <h3 className="font-semibold text-surface-900 mb-3">Platform SDKs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {platformSDKs.map(sdk => (
                        <div key={sdk.id} className="card p-4 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
                                <Terminal className="w-5 h-5 text-purple-600" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-surface-900 text-sm">{sdk.name}</h4>
                                <p className="text-xs text-surface-400">{sdk.language} • v{sdk.version}</p>
                            </div>
                            <button className="btn-ghost text-xs"><Download className="w-3 h-3" /> Docs</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// MAIN WORKBENCH - Tab-based App Workspace
// ============================================================================
const Workbench = () => {
    const navigate = useNavigate();
    const {
        currentApp, currentAppId,
        createApp, updateApp, saveApp, deployApp, publishToAppRepo,
        addWorkflow, addBusinessAction,
    } = useAppContext();

    const [activeTab, setActiveTab] = useState('overview');
    const [saving, setSaving] = useState(false);
    const [publishing, setPublishing] = useState(false);

    // Auto-create a blank app if none selected
    useEffect(() => {
        if (!currentAppId) {
            createApp();
        }
    }, [currentAppId, createApp]);

    if (!currentApp) {
        return <div className="flex items-center justify-center h-64 text-surface-400">Loading workspace...</div>;
    }

    // Dynamic tabs based on app type
    const appType = currentApp.type || 'custom';
    const typeConfig = APP_TYPES[appType] || APP_TYPES['custom'];
    const visibleTabs = (typeConfig.tabs || Object.keys(ALL_TABS)).map(id => ALL_TABS[id]).filter(Boolean);

    // Reset to overview if current tab is not visible for this app type
    if (!visibleTabs.find(t => t.id === activeTab)) {
        setActiveTab('overview');
    }

    const handleSave = () => {
        setSaving(true);
        saveApp();
        setTimeout(() => setSaving(false), 1000);
    };

    const handlePublish = () => {
        setPublishing(true);
        setTimeout(() => {
            publishToAppRepo();
            setPublishing(false);
        }, 2000);
    };

    const renderTab = () => {
        switch (activeTab) {
            case 'overview': return <OverviewTab app={currentApp} />;
            case 'ui': return <UITab app={currentApp} updateApp={updateApp} />;
            case 'data': return <DataTab app={currentApp} updateApp={updateApp} />;
            case 'logic': return <LogicTab app={currentApp} updateApp={updateApp} addWorkflow={addWorkflow} />;
            case 'integrations': return <IntegrationsTab app={currentApp} updateApp={updateApp} addBusinessAction={addBusinessAction} />;
            case 'security': return <SecurityTab app={currentApp} updateApp={updateApp} />;
            case 'test': return <TestTab app={currentApp} updateApp={updateApp} />;
            case 'release': return <ReleaseTab app={currentApp} onPublish={handlePublish} publishing={publishing} />;
            case 'sdks': return <SDKsTab app={currentApp} />;
            default: return <OverviewTab app={currentApp} />;
        }
    };

    return (
        <div className="animate-fade-in -m-6 flex flex-col h-[calc(100vh-3.5rem)]">
            {/* Header Bar */}
            <div className="bg-white border-b border-surface-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <input
                                value={currentApp.name || ''}
                                onChange={e => updateApp({ name: e.target.value })}
                                placeholder="Untitled App"
                                className="text-lg font-bold text-surface-900 bg-transparent border-none focus:outline-none focus:ring-0 p-0 w-64"
                            />
                            <span className={`text-xs px-2 py-0.5 rounded-full ${currentApp.status === 'deployed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {currentApp.status}
                            </span>
                            {typeConfig && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-600">
                                    {typeConfig.label}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                            <span>Env: <strong className="text-surface-600 capitalize">{currentApp.environment}</strong></span>
                            <span>v{currentApp.version}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Collaborator avatars */}
                    <div className="flex -space-x-2">
                        {(currentApp.collaborators || []).slice(0, 3).map((c, i) => (
                            <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white" title={c.name}>
                                {(c.name || '?')[0].toUpperCase()}
                            </div>
                        ))}
                    </div>

                    {/* Save */}
                    <button onClick={handleSave} className="btn-secondary">
                        {saving ? <Check className="w-4 h-4 text-emerald-500" /> : <Save className="w-4 h-4" />}
                        {saving ? 'Saved' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Tab Bar — dynamic per app type */}
            <div className="bg-white border-b border-surface-200 px-6 flex gap-0 overflow-x-auto flex-shrink-0">
                {visibleTabs.map(tab => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${active ? 'border-primary-500 text-primary-600' : 'border-transparent text-surface-500 hover:text-surface-700 hover:border-surface-300'
                                }`}>
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-surface-50">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                    >
                        {renderTab()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Workbench;

