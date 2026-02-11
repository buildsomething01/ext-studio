import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Workflow, Layout, Globe, Plus, ClipboardList, Terminal,
    ChevronRight, ChevronLeft, Check, X,
    PanelLeft, LayoutDashboard, MousePointer, PanelTop, FormInput,
    Database, Zap, Clock, Users, Sparkles, Download, Upload,
} from 'lucide-react';
import {
    useAppContext, appTemplates, APP_TYPES, platformDataModels, platformSDKs,
    platformUISlots, platformEvents, triggerTypes,
} from '../context/AppContext';

const templateIcons = { Workflow, Layout, Globe, Plus, ClipboardList, Terminal, Sparkles, FormInput, Database };
const triggerIcons = { MousePointer, Zap, Clock, Globe };
const slotIcons = { panel: PanelLeft, tile: LayoutDashboard, action: MousePointer, page: PanelTop, form: FormInput };

const ALL_STEPS = [
    { id: 'template', label: 'Template', icon: Sparkles },
    { id: 'sdks', label: 'SDK Selection', icon: Terminal },
    { id: 'ui', label: 'UI Surfaces', icon: Layout },
    { id: 'data', label: 'Data Sources', icon: Database },
    { id: 'triggers', label: 'Triggers', icon: Zap },
    { id: 'team', label: 'Team', icon: Users },
];

// Steps visible per app type — template step always shown
const getStepsForType = (appType) => {
    const typeConfig = APP_TYPES[appType];
    if (!typeConfig) return ALL_STEPS;
    const tabs = typeConfig.tabs || [];
    return ALL_STEPS.filter(s => {
        if (s.id === 'template' || s.id === 'team') return true;
        if (s.id === 'sdks') return tabs.includes('sdks');
        if (s.id === 'ui') return tabs.includes('ui');
        if (s.id === 'data') return tabs.includes('data');
        if (s.id === 'triggers') return tabs.includes('logic');
        return true;
    });
};

// ============================================================================
// STEP COMPONENTS
// ============================================================================

const StepTemplate = ({ data, onChange }) => (
    <div>
        <h2 className="text-xl font-bold text-surface-900 mb-2">Choose a Template</h2>
        <p className="text-surface-500 mb-6">Pick a starting point for your app or start blank.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {appTemplates.map((t) => {
                const Icon = templateIcons[t.icon] || Plus;
                const selected = data.templateId === t.id;
                return (
                    <button
                        key={t.id}
                        onClick={() => onChange({ templateId: t.id, templateName: t.name, type: t.category || 'custom' })}
                        className={`p-5 rounded-xl border-2 text-left transition-all ${selected
                            ? 'border-primary-500 bg-primary-50 shadow-md'
                            : 'border-surface-200 bg-white hover:border-primary-300 hover:shadow-sm'
                            }`}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            {selected && <Check className="w-5 h-5 text-primary-500" />}
                        </div>
                        <h3 className="font-semibold text-surface-900">{t.name}</h3>
                        <p className="text-sm text-surface-500 mt-1">{t.description}</p>
                        {t.popular && <span className="inline-block mt-2 text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">Popular</span>}
                    </button>
                );
            })}
        </div>
    </div>
);

const StepSDKSelection = ({ data, onChange }) => (
    <div>
        <h2 className="text-xl font-bold text-surface-900 mb-2">Select Platform SDK</h2>
        <p className="text-surface-500 mb-6">Choose an SDK to jumpstart your pro-code development.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {platformSDKs.map((sdk) => {
                const selected = data.selectedSDK === sdk.id;
                return (
                    <button
                        key={sdk.id}
                        onClick={() => onChange({ selectedSDK: sdk.id })}
                        className={`p-5 rounded-xl border-2 text-left transition-all ${selected
                            ? 'border-primary-500 bg-primary-50 shadow-md'
                            : 'border-surface-200 bg-white hover:border-primary-300 hover:shadow-sm'
                            }`}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                <Terminal className="w-5 h-5" />
                            </div>
                            {selected && <Check className="w-5 h-5 text-primary-500" />}
                        </div>
                        <h3 className="font-semibold text-surface-900">{sdk.name}</h3>
                        <p className="text-sm text-surface-400 mt-1">{sdk.language} • v{sdk.version}</p>
                        <p className="text-xs text-surface-500 mt-2">{sdk.desc}</p>
                    </button>
                );
            })}
        </div>
        <div className="mt-6 p-6 border-2 border-dashed border-surface-300 rounded-xl text-center">
            <Upload className="w-8 h-8 text-surface-300 mx-auto mb-2" />
            <p className="text-sm text-surface-500">Or <span className="text-primary-600 font-medium">upload your own</span> backend bundle later in the workbench</p>
        </div>
    </div>
);

const StepUISurfaces = ({ data, onChange }) => {
    const toggle = (id) => {
        const current = data.uiSlots || [];
        onChange({ uiSlots: current.includes(id) ? current.filter(s => s !== id) : [...current, id] });
    };
    return (
        <div>
            <h2 className="text-xl font-bold text-surface-900 mb-2">Pick UI Surfaces</h2>
            <p className="text-surface-500 mb-6">Where will your app appear in UKG? Select the UI slots you need.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {platformUISlots.map((slot) => {
                    const Icon = slotIcons[slot.id] || Layout;
                    const selected = (data.uiSlots || []).includes(slot.id);
                    return (
                        <button
                            key={slot.id}
                            onClick={() => toggle(slot.id)}
                            className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${selected
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-surface-200 bg-white hover:border-primary-300'
                                }`}
                        >
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-surface-900">{slot.name}</h3>
                                <p className="text-xs text-surface-400 mt-0.5">{slot.surfaces.join(' • ')}</p>
                            </div>
                            {selected && <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

const StepDataSources = ({ data, onChange }) => {
    const toggle = (id) => {
        const current = data.selectedModels || [];
        onChange({ selectedModels: current.includes(id) ? current.filter(s => s !== id) : [...current, id] });
    };
    return (
        <div>
            <h2 className="text-xl font-bold text-surface-900 mb-2">Pick Data Sources</h2>
            <p className="text-surface-500 mb-6">Select UKG data objects your app will read or write.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {platformDataModels.map((model) => {
                    const selected = (data.selectedModels || []).includes(model.id);
                    return (
                        <button
                            key={model.id}
                            onClick={() => toggle(model.id)}
                            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${selected
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-surface-200 bg-white hover:border-primary-300'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                <Database className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-surface-900 text-sm">{model.name}</h3>
                                <p className="text-xs text-surface-400">{model.fields} fields • {model.domain}</p>
                            </div>
                            {selected && <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />}
                        </button>
                    );
                })}
            </div>
            <label className="flex items-center gap-3 mt-4 p-4 rounded-xl border-2 border-dashed border-surface-300 hover:border-primary-300 cursor-pointer transition-all">
                <input
                    type="checkbox"
                    checked={data.addCustomTable || false}
                    onChange={(e) => onChange({ addCustomTable: e.target.checked })}
                    className="w-4 h-4 rounded border-surface-300 text-primary-500 focus:ring-primary-500"
                />
                <div>
                    <span className="font-medium text-surface-700">Add custom extension table</span>
                    <span className="text-xs text-surface-400 block">Create a namespaced ext.* table for your app's data</span>
                </div>
            </label>
        </div>
    );
};

const StepTriggers = ({ data, onChange }) => {
    const toggleTrigger = (id) => {
        const current = data.triggers || [];
        onChange({ triggers: current.includes(id) ? current.filter(t => t !== id) : [...current, id] });
    };
    const toggleEvent = (id) => {
        const current = data.subscribedEvents || [];
        onChange({ subscribedEvents: current.includes(id) ? current.filter(e => e !== id) : [...current, id] });
    };
    const showEvents = (data.triggers || []).includes('event');

    return (
        <div>
            <h2 className="text-xl font-bold text-surface-900 mb-2">Pick Triggers</h2>
            <p className="text-surface-500 mb-6">How will your app be triggered?</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {triggerTypes.map((t) => {
                    const Icon = triggerIcons[t.icon] || Zap;
                    const selected = (data.triggers || []).includes(t.id);
                    return (
                        <button
                            key={t.id}
                            onClick={() => toggleTrigger(t.id)}
                            className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${selected
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-surface-200 bg-white hover:border-primary-300'
                                }`}
                        >
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${selected ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-500'}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-surface-900">{t.name}</h3>
                                <p className="text-xs text-surface-400 mt-0.5">{t.desc}</p>
                            </div>
                            {selected && <Check className="w-5 h-5 text-primary-500 flex-shrink-0" />}
                        </button>
                    );
                })}
            </div>

            {showEvents && (
                <div className="mt-6">
                    <h3 className="font-semibold text-surface-700 mb-3">Select Events to Subscribe</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {platformEvents.map((event) => {
                            const selected = (data.subscribedEvents || []).includes(event.id);
                            return (
                                <button
                                    key={event.id}
                                    onClick={() => toggleEvent(event.id)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all ${selected
                                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                                        : 'border-surface-200 hover:border-surface-300 text-surface-700'
                                        }`}
                                >
                                    <Zap className={`w-3.5 h-3.5 flex-shrink-0 ${selected ? 'text-primary-500' : 'text-surface-400'}`} />
                                    <div className="flex-1 min-w-0">
                                        <span className="font-medium">{event.name}</span>
                                        <span className="text-xs text-surface-400 block truncate">{event.desc}</span>
                                    </div>
                                    {selected && <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

const StepTeam = ({ data, onChange }) => {
    const collabs = data.collaborators || [{ name: '', role: 'Admin' }];

    const updateCollab = (idx, field, value) => {
        const updated = collabs.map((c, i) => i === idx ? { ...c, [field]: value } : c);
        onChange({ collaborators: updated });
    };
    const addCollab = () => {
        onChange({ collaborators: [...collabs, { name: '', role: 'Builder' }] });
    };
    const removeCollab = (idx) => {
        if (collabs.length <= 1) return;
        onChange({ collaborators: collabs.filter((_, i) => i !== idx) });
    };

    return (
        <div>
            <h2 className="text-xl font-bold text-surface-900 mb-2">Add Collaborators</h2>
            <p className="text-surface-500 mb-6">Who's working on this app? Assign roles.</p>
            <div className="space-y-3">
                {collabs.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-surface-200">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {(c.name || '?')[0].toUpperCase()}
                        </div>
                        <input
                            type="text"
                            placeholder="Name"
                            value={c.name}
                            onChange={(e) => updateCollab(idx, 'name', e.target.value)}
                            className="flex-1 px-3 py-2 rounded-lg border border-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <select
                            value={c.role}
                            onChange={(e) => updateCollab(idx, 'role', e.target.value)}
                            className="px-3 py-2 rounded-lg border border-surface-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="Admin">Admin</option>
                            <option value="Builder">Builder</option>
                            <option value="Engineer">Engineer</option>
                            <option value="Viewer">Viewer</option>
                        </select>
                        {collabs.length > 1 && (
                            <button onClick={() => removeCollab(idx)} className="p-1.5 text-surface-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                ))}
            </div>
            <button
                onClick={addCollab}
                className="mt-3 flex items-center gap-2 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
                <Plus className="w-4 h-4" /> Add collaborator
            </button>
        </div>
    );
};

// ============================================================================
// MAIN WIZARD
// ============================================================================
const CreateAppWizard = () => {
    const navigate = useNavigate();
    const { createFromWizard } = useAppContext();
    const [stepIdx, setStepIdx] = useState(0);
    const [data, setData] = useState({
        templateId: null,
        templateName: '',
        type: 'custom',
        name: '',
        description: '',
        uiSlots: [],
        selectedModels: [],
        selectedAPIs: [],
        triggers: [],
        subscribedEvents: [],
        addCustomTable: false,
        collaborators: [{ name: 'You', role: 'Admin' }],
    });

    // Adaptive steps based on selected app type
    const visibleSteps = getStepsForType(data.type);
    const currentStep = visibleSteps[stepIdx];

    // When template selected, pre-fill from its config
    const handleTemplateData = (updates) => {
        const newData = { ...data, ...updates };
        if (updates.templateId) {
            const template = appTemplates.find(t => t.id === updates.templateId);
            if (template) {
                newData.uiSlots = [...template.preConfig.uiSlots];
                newData.selectedModels = [...template.preConfig.selectedModels];
                newData.triggers = [...template.preConfig.triggers];
                newData.subscribedEvents = [...template.preConfig.subscribedEvents];
                newData.selectedAPIs = [...(template.preConfig.selectedAPIs || [])];
            }
        }
        setData(newData);
    };

    const handleChange = (updates) => setData(prev => ({ ...prev, ...updates }));

    const canNext = () => {
        if (currentStep?.id === 'template') return !!data.templateId;
        return true;
    };

    const handleFinish = () => {
        createFromWizard(data);
        navigate('/workbench');
    };

    const renderStep = () => {
        switch (currentStep?.id) {
            case 'template': return <StepTemplate data={data} onChange={handleTemplateData} />;
            case 'sdks': return <StepSDKSelection data={data} onChange={handleChange} />;
            case 'ui': return <StepUISurfaces data={data} onChange={handleChange} />;
            case 'data': return <StepDataSources data={data} onChange={handleChange} />;
            case 'triggers': return <StepTriggers data={data} onChange={handleChange} />;
            case 'team': return <StepTeam data={data} onChange={handleChange} />;
            default: return null;
        }
    };

    const isLast = stepIdx >= visibleSteps.length - 1;

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            {/* Progress Bar */}
            <div className="flex items-center justify-between mb-8">
                {visibleSteps.map((s, idx) => {
                    const Icon = s.icon;
                    const isActive = stepIdx === idx;
                    const isDone = stepIdx > idx;
                    return (
                        <div key={s.id} className="flex items-center flex-1">
                            <button
                                onClick={() => isDone && setStepIdx(idx)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${isActive ? 'bg-primary-100 text-primary-700' :
                                    isDone ? 'text-primary-500 hover:bg-primary-50 cursor-pointer' :
                                        'text-surface-400'
                                    }`}
                            >
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isActive ? 'bg-primary-500 text-white' :
                                    isDone ? 'bg-primary-100 text-primary-600' :
                                        'bg-surface-200 text-surface-500'
                                    }`}>
                                    {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                                </div>
                                <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
                            </button>
                            {idx < visibleSteps.length - 1 && (
                                <div className={`flex-1 h-0.5 mx-2 rounded ${isDone ? 'bg-primary-300' : 'bg-surface-200'}`} />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Step Content */}
            <div className="bg-white rounded-2xl border border-surface-200 p-8 shadow-sm min-h-[400px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep?.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                    >
                        {renderStep()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
                <button
                    onClick={() => stepIdx === 0 ? navigate('/dashboard') : setStepIdx(stepIdx - 1)}
                    className="btn-secondary"
                >
                    <ChevronLeft className="w-4 h-4" />
                    {stepIdx === 0 ? 'Cancel' : 'Back'}
                </button>
                <div className="text-sm text-surface-400">Step {stepIdx + 1} of {visibleSteps.length}</div>
                {!isLast ? (
                    <button
                        onClick={() => setStepIdx(stepIdx + 1)}
                        disabled={!canNext()}
                        className={`btn-primary ${!canNext() ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        Next
                        <ChevronRight className="w-4 h-4" />
                    </button>
                ) : (
                    <button onClick={handleFinish} className="btn-primary">
                        <Sparkles className="w-4 h-4" />
                        Create App
                    </button>
                )}
            </div>
        </div>
    );
};

export default CreateAppWizard;

