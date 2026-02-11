import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Package, Database, Globe, Zap, Layout, Workflow, Terminal, Sparkles, FormInput,
    Plus, ChevronRight, ArrowRight, Edit3, CheckCircle,
    Clock, AlertCircle, ClipboardList, ChevronDown,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext, appTemplates, APP_TYPES } from '../context/AppContext';

const iconMap = { Workflow, Zap, Layout, Globe, Database, ClipboardList, Plus, Terminal, Sparkles, FormInput };

const statusConfig = {
    deployed: { label: 'Deployed', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    draft: { label: 'Draft', color: 'bg-amber-100 text-amber-700', icon: Clock },
    error: { label: 'Error', color: 'bg-red-100 text-red-700', icon: AlertCircle },
};

// Category display order excluding custom (shown separately)
const CATEGORY_ORDER = ['business-form', 'data-model', 'workflow', 'integration', 'pro-code'];

const Dashboard = () => {
    const navigate = useNavigate();
    const { apps, openApp } = useAppContext();
    const [expandedCategories, setExpandedCategories] = useState(
        () => Object.fromEntries(CATEGORY_ORDER.map(c => [c, true]))
    );

    const handleOpenApp = (app) => {
        openApp(app.id);
        navigate('/workbench');
    };

    const toggleCategory = (catId) => {
        setExpandedCategories(prev => ({ ...prev, [catId]: !prev[catId] }));
    };

    // Group templates by category (excluding custom)
    const groupedTemplates = useMemo(() => {
        const groups = {};
        CATEGORY_ORDER.forEach(catId => { groups[catId] = []; });
        appTemplates.forEach(t => {
            if (t.category !== 'custom' && groups[t.category]) {
                groups[t.category].push(t);
            }
        });
        return groups;
    }, []);

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="text-center pt-4">
                <h1 className="text-3xl font-bold text-surface-900">What would you like to build?</h1>
                <p className="text-surface-500 mt-2">Start with a template or create from scratch</p>
            </div>

            {/* Main Action */}
            <div className="flex justify-center">
                <button
                    onClick={() => navigate('/create-app')}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                    <Plus className="w-5 h-5" />
                    Create New App
                </button>
            </div>

            {/* Templates Grouped by Category */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-surface-900">Start from Template</h2>

                {CATEGORY_ORDER.map(catId => {
                    const catMeta = APP_TYPES[catId];
                    const templates = groupedTemplates[catId];
                    if (!templates || templates.length === 0) return null;
                    const CatIcon = iconMap[catMeta.icon] || Package;
                    const isExpanded = expandedCategories[catId];

                    return (
                        <div key={catId} className="bg-white border border-surface-200 rounded-xl overflow-hidden">
                            {/* Category Header */}
                            <button
                                onClick={() => toggleCategory(catId)}
                                className="w-full flex items-center gap-3 p-4 hover:bg-surface-50 transition-colors cursor-pointer"
                            >
                                <div className="w-9 h-9 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                                    <CatIcon className="w-5 h-5 text-primary-600" />
                                </div>
                                <div className="flex-1 text-left">
                                    <h3 className="font-semibold text-surface-900">{catMeta.label}</h3>
                                    <p className="text-xs text-surface-500">{catMeta.description}</p>
                                </div>
                                <span className="text-xs px-2 py-0.5 bg-surface-100 text-surface-500 rounded-full">{templates.length}</span>
                                <ChevronDown className={`w-4 h-4 text-surface-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Template Cards */}
                            {isExpanded && (
                                <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {templates.map(template => {
                                        const Icon = iconMap[template.icon] || Package;
                                        return (
                                            <motion.button
                                                key={template.id}
                                                whileHover={{ y: -2 }}
                                                onClick={() => navigate('/create-app', { state: { templateId: template.id } })}
                                                className="p-4 bg-surface-50 border border-surface-200 rounded-xl text-left hover:border-primary-300 hover:shadow-md transition-all group cursor-pointer"
                                            >
                                                <div className="flex items-start justify-between mb-2">
                                                    <div className="w-9 h-9 rounded-lg bg-white border border-surface-200 flex items-center justify-center group-hover:border-primary-200 transition-colors">
                                                        <Icon className="w-4.5 h-4.5 text-primary-600" />
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        {template.popular && (
                                                            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-medium">Popular</span>
                                                        )}
                                                        <span className="text-xs px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full font-medium">
                                                            {catMeta.label}
                                                        </span>
                                                    </div>
                                                </div>
                                                <h4 className="font-semibold text-surface-900 text-sm">{template.name}</h4>
                                                <p className="text-xs text-surface-500 mt-0.5 line-clamp-2">{template.description}</p>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* Custom App Card */}
                <motion.button
                    whileHover={{ y: -2 }}
                    onClick={() => navigate('/create-app', { state: { templateId: 'blank' } })}
                    className="w-full p-5 bg-white border-2 border-dashed border-surface-300 rounded-xl text-left hover:border-primary-400 hover:shadow-md transition-all group cursor-pointer flex items-center gap-4"
                >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center flex-shrink-0 group-hover:from-primary-200 group-hover:to-secondary-200 transition-colors">
                        <Sparkles className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-surface-900">Custom App</h3>
                        <p className="text-sm text-surface-500">Not satisfied with templates? Start from scratch with full flexibility.</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-surface-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                </motion.button>
            </div>

            {/* Quick Access */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { icon: Database, label: 'Data Models', path: '/registry/data-model' },
                    { icon: Globe, label: 'APIs', path: '/registry/api' },
                    { icon: Zap, label: 'Events', path: '/registry/event' },
                    { icon: Layout, label: 'UI Slots', path: '/registry/ui-slot' },
                ].map((item) => (
                    <Link
                        key={item.label}
                        to={item.path}
                        className="flex items-center gap-3 p-4 bg-surface-50 rounded-xl hover:bg-surface-100 transition-colors"
                    >
                        <item.icon className="w-5 h-5 text-surface-400" />
                        <span className="text-sm font-medium text-surface-700">{item.label}</span>
                        <ChevronRight className="w-4 h-4 text-surface-300 ml-auto" />
                    </Link>
                ))}
            </div>

            {/* Your Apps */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-surface-900">Your Apps</h2>
                    <Link to="/packages" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
                        View all <ArrowRight className="w-3 h-3" />
                    </Link>
                </div>
                {apps.length === 0 ? (
                    <div className="text-center py-12 bg-white border border-surface-200 rounded-xl">
                        <Package className="w-10 h-10 text-surface-300 mx-auto mb-3" />
                        <p className="text-surface-500">No apps yet. Create one above!</p>
                    </div>
                ) : (
                    <div className="bg-white border border-surface-200 rounded-xl divide-y divide-surface-100">
                        {apps.slice(0, 5).map((app) => {
                            const status = statusConfig[app.status] || statusConfig.draft;
                            const StatusIcon = status.icon;
                            const appType = APP_TYPES[app.type];
                            return (
                                <div key={app.id} className="flex items-center gap-4 p-4 hover:bg-surface-50 transition-colors">
                                    <div className="w-10 h-10 rounded-lg bg-surface-100 flex items-center justify-center">
                                        <Package className="w-5 h-5 text-surface-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-surface-900 truncate">{app.name || 'Untitled App'}</span>
                                            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${status.color}`}>
                                                <StatusIcon className="w-3 h-3" />
                                                {status.label}
                                            </span>
                                            {appType && (
                                                <span className="text-xs px-2 py-0.5 bg-surface-100 text-surface-500 rounded-full">
                                                    {appType.label}
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-xs text-surface-400 mt-0.5">
                                            {app.version} • {app.author} • Updated {app.updatedAt}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleOpenApp(app)}
                                        className="btn-ghost p-2"
                                        title="Edit app"
                                    >
                                        <Edit3 className="w-4 h-4 text-surface-400" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

