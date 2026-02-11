import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
    Package, Search, Plus, CheckCircle, Clock, AlertCircle,
    ChevronRight, Shield, Eye, ArrowUpRight, Box,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const statusConfig = {
    deployed: { label: 'Deployed', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    draft: { label: 'Draft', color: 'bg-amber-100 text-amber-700', icon: Clock },
    error: { label: 'Error', color: 'bg-red-100 text-red-700', icon: AlertCircle },
};

const tierColors = {
    A: 'bg-purple-100 text-purple-700',
    B: 'bg-blue-100 text-blue-700',
    C: 'bg-surface-100 text-surface-600',
};

const PackageCard = ({ app, onOpen }) => {
    const status = statusConfig[app.status] || statusConfig.draft;
    const StatusIcon = status.icon;
    return (
        <motion.div whileHover={{ y: -2 }}
            className="card p-5 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-surface-900">{app.name || 'Untitled App'}</h3>
                        <div className="text-xs text-surface-400 mt-0.5">v{app.version} • {app.author}</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tierColors[app.tier] || tierColors.C}`}>
                        Tier {app.tier}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${status.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                    </span>
                </div>
            </div>

            <p className="text-sm text-surface-500 mb-4">{app.description || 'No description'}</p>

            {/* Components */}
            {app.components && Object.keys(app.components).length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {Object.entries(app.components).map(([type, count]) => (
                        <span key={type} className="text-xs px-2 py-1 bg-surface-100 rounded capitalize">
                            {count} {type}
                        </span>
                    ))}
                </div>
            )}

            {/* Environments */}
            {app.environments && (
                <div className="flex items-center gap-4 mb-4">
                    {Object.entries(app.environments).map(([env, envStatus]) => (
                        <div key={env} className="flex items-center gap-1.5 text-xs">
                            <div className={`w-2 h-2 rounded-full ${envStatus === 'deployed' ? 'bg-emerald-500' : envStatus === 'pending' ? 'bg-amber-500' : 'bg-surface-300'}`} />
                            <span className="uppercase text-surface-500">{env}</span>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex items-center gap-2 pt-3 border-t border-surface-100">
                <button onClick={() => onOpen(app)} className="btn-secondary text-xs flex-1">
                    <Eye className="w-3 h-3" /> View Details
                </button>
                <button onClick={() => onOpen(app)} className="btn-secondary text-xs flex-1">
                    <ArrowUpRight className="w-3 h-3" /> Edit
                </button>
            </div>
        </motion.div>
    );
};

const ConformanceChecker = () => (
    <div className="card p-5">
        <h3 className="font-semibold text-surface-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" /> Conformance Checker
        </h3>
        <div className="space-y-2">
            {[
                { check: 'API Rate Limits', passed: true },
                { check: 'Security Scan', passed: true },
                { check: 'Data Privacy', passed: true },
                { check: 'Performance Budget', passed: false },
            ].map((v) => (
                <div key={v.check} className="flex items-center gap-2 text-sm">
                    {v.passed ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-amber-500" />}
                    <span className={v.passed ? 'text-surface-700' : 'text-amber-600'}>{v.check}</span>
                </div>
            ))}
        </div>
    </div>
);

const Packages = () => {
    const navigate = useNavigate();
    const { apps, openApp } = useAppContext();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = apps.filter(app => {
        const matchesSearch = app.name?.toLowerCase().includes(search.toLowerCase());
        if (filter === 'all') return matchesSearch;
        return matchesSearch && app.status === filter;
    });

    const handleOpenApp = (app) => {
        openApp(app.id);
        navigate('/workbench');
    };

    return (
        <div className="max-w-6xl mx-auto animate-fade-in space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900 flex items-center gap-2">
                        <Box className="w-7 h-7 text-primary-500" /> Packages
                    </h1>
                    <p className="text-surface-500 text-sm mt-1">Your built applications and packages</p>
                </div>
                <Link to="/create-app" className="btn-primary">
                    <Plus className="w-4 h-4" /> Create Package
                </Link>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                    <input type="text" placeholder="Search packages..."
                        className="input pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <div className="flex items-center gap-1 bg-surface-100 rounded-lg p-1">
                    {['all', 'deployed', 'draft'].map((f) => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 text-sm rounded-md capitalize ${filter === f ? 'bg-white shadow-sm text-surface-900' : 'text-surface-500'}`}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Package Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filtered.map((app) => (
                    <PackageCard key={app.id} app={app} onOpen={handleOpenApp} />
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16">
                    <Package className="w-12 h-12 text-surface-300 mx-auto mb-4" />
                    <h3 className="font-semibold text-surface-900 mb-1">No packages found</h3>
                    <p className="text-surface-500 text-sm mb-4">Get started by creating a new app</p>
                    <Link to="/create-app" className="btn-primary"><Plus className="w-4 h-4" /> Create App</Link>
                </div>
            )}

            {/* Conformance */}
            <ConformanceChecker />
        </div>
    );
};

export default Packages;
