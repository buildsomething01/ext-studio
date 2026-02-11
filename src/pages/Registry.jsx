import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Filter, Grid3X3, List, Globe, Wrench, Sparkles,
    Database, Zap, Layout, Table2, ChevronRight, ExternalLink,
    Copy, BookOpen, X, Plus, Terminal,
} from 'lucide-react';
import {
    hcmApis, hcmTools, hcmSkills, hcmDataModels,
    hcmEvents, hcmUISlots, hcmCustomTables,
    assetCategories, getAllAssets,
} from '../data/hcmMockData';
import { useAppContext } from '../context/AppContext';

const iconMap = { Globe, Wrench, Sparkles, Database, Zap, Layout, Table2, Terminal };

const getCategoryIcon = (category) => {
    switch (category) {
        case 'api': return Globe;
        case 'tool': return Wrench;
        case 'skill': return Sparkles;
        case 'data-model': return Database;
        case 'event': return Zap;
        case 'ui-slot': return Layout;
        case 'custom-table': return Table2;
        case 'sdk': return Terminal;
        default: return Database;
    }
};

const CategoryTab = ({ category, isActive, onClick }) => {
    const Icon = iconMap[category.icon];
    return (
        <button onClick={onClick}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${isActive ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                }`}>
            {Icon && <Icon className="w-4 h-4" />}
            {category.label}
            <span className={`px-1.5 py-0.5 rounded-md text-xs ${isActive ? 'bg-white/20 text-white' : 'bg-surface-200 text-surface-500'}`}>
                {category.count}
            </span>
        </button>
    );
};

const AssetCard = ({ asset, onClick }) => {
    const Icon = getCategoryIcon(asset.category);
    const getStatusBadge = (status) => {
        switch (status) {
            case 'stable': return <span className="badge-success">Stable</span>;
            case 'beta': return <span className="badge-warning">Beta</span>;
            case 'deprecated': return <span className="badge-error">Deprecated</span>;
            default: return null;
        }
    };

    return (
        <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
            onClick={() => onClick(asset)} className="card-interactive p-5 cursor-pointer group">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/10 to-secondary-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-surface-900 truncate group-hover:text-primary-600 transition-colors">{asset.name}</h3>
                        {getStatusBadge(asset.status)}
                    </div>
                    <p className="text-sm text-surface-500 line-clamp-2 mt-1">{asset.description}</p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                        {asset.version && <span className="badge-primary">{asset.version}</span>}
                        {asset.domain && <span className="badge-secondary">{asset.domain}</span>}
                        {asset.endpoints && <span className="text-xs text-surface-400">{asset.endpoints} endpoints</span>}
                        {asset.fields && <span className="text-xs text-surface-400">{asset.fields} fields</span>}
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-surface-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </div>
        </motion.div>
    );
};

const AssetDetail = ({ asset, onClose, onUseInWorkbench }) => {
    if (!asset) return null;
    const Icon = getCategoryIcon(asset.category);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-surface-200">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                                <Icon className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-surface-900">{asset.name}</h2>
                                <div className="flex items-center gap-2 mt-1">
                                    {asset.version && <span className="badge-primary">{asset.version}</span>}
                                    {asset.status === 'stable' && <span className="badge-success">Stable</span>}
                                    {asset.status === 'beta' && <span className="badge-warning">Beta</span>}
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-surface-100 rounded-lg transition-colors">
                            <X className="w-5 h-5 text-surface-500" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(80vh-200px)] scrollbar-thin space-y-6">
                    <div>
                        <h3 className="text-sm font-semibold text-surface-900 mb-2">Description</h3>
                        <p className="text-surface-600">{asset.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {asset.domain && <div><h3 className="text-sm font-semibold text-surface-900 mb-1">Domain</h3><p className="text-surface-600 capitalize">{asset.domain}</p></div>}
                        {asset.endpoints && <div><h3 className="text-sm font-semibold text-surface-900 mb-1">Endpoints</h3><p className="text-surface-600">{asset.endpoints}</p></div>}
                        {asset.methods && (
                            <div><h3 className="text-sm font-semibold text-surface-900 mb-1">Methods</h3>
                                <div className="flex gap-1">{asset.methods.map((m) => <span key={m} className="badge-secondary text-xs">{m}</span>)}</div>
                            </div>
                        )}
                        {asset.fields && <div><h3 className="text-sm font-semibold text-surface-900 mb-1">Fields</h3><p className="text-surface-600">{asset.fields}</p></div>}
                    </div>
                    {asset.tags && (
                        <div><h3 className="text-sm font-semibold text-surface-900 mb-2">Tags</h3>
                            <div className="flex flex-wrap gap-2">{asset.tags.map((tag) => <span key={tag} className="px-2.5 py-1 bg-surface-100 text-surface-600 rounded-lg text-sm">{tag}</span>)}</div>
                        </div>
                    )}
                    {asset.capabilities && (
                        <div><h3 className="text-sm font-semibold text-surface-900 mb-2">Capabilities</h3>
                            <ul className="space-y-2">{asset.capabilities.map((cap, idx) => <li key={idx} className="flex items-center gap-2 text-surface-600"><div className="w-1.5 h-1.5 rounded-full bg-primary-500" />{cap}</li>)}</ul>
                        </div>
                    )}
                    {asset.inputSchema && (
                        <div><h3 className="text-sm font-semibold text-surface-900 mb-2">Input Schema</h3>
                            <pre className="bg-surface-100 p-4 rounded-lg text-sm text-surface-700 overflow-x-auto font-mono">{JSON.stringify(asset.inputSchema, null, 2)}</pre>
                        </div>
                    )}
                    {asset.category === 'sdk' && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-surface-50 rounded-xl border border-surface-100">
                                <span className="text-xs text-surface-400 block mb-1">Language</span>
                                <span className="font-semibold text-surface-900">{asset.language}</span>
                            </div>
                            <div className="p-3 bg-surface-50 rounded-xl border border-surface-100">
                                <span className="text-xs text-surface-400 block mb-1">Version</span>
                                <span className="font-semibold text-surface-900">{asset.version}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-surface-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button className="btn-ghost text-sm"><BookOpen className="w-4 h-4" /> Documentation</button>
                        <button className="btn-ghost text-sm"><Copy className="w-4 h-4" /> Copy ID</button>
                    </div>
                    <button onClick={() => onUseInWorkbench(asset)} className="btn-primary text-sm">
                        <Plus className="w-4 h-4" /> Add to Current App
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Registry = () => {
    const { category: urlCategory } = useParams();
    const navigate = useNavigate();
    const { currentApp, currentAppId, createApp, updateApp, openApp } = useAppContext();
    const [selectedCategory, setSelectedCategory] = useState(urlCategory || 'all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [addedFeedback, setAddedFeedback] = useState(null);

    const allAssets = useMemo(() => getAllAssets(), []);

    const filteredAssets = useMemo(() => {
        let assets = selectedCategory === 'all' ? allAssets : allAssets.filter(a => a.category === selectedCategory);
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            assets = assets.filter(a =>
                a.name.toLowerCase().includes(query) ||
                a.description.toLowerCase().includes(query) ||
                a.tags?.some(t => t.toLowerCase().includes(query))
            );
        }
        return assets;
    }, [allAssets, selectedCategory, searchQuery]);

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        navigate(categoryId === 'all' ? '/registry' : `/registry/${categoryId}`);
    };

    const handleUseInWorkbench = (asset) => {
        // Ensure there's a current app
        if (!currentAppId) {
            createApp();
        }

        // Map registry asset category to workbench module
        const cat = asset.category;
        if (cat === 'api' && asset.id) {
            // Find matching platform API id pattern
            const apiId = asset.id.replace('api-', '').replace(/-/g, '-') + '-api';
            // Try to add to selected APIs
            const currentAPIs = currentApp?.selectedAPIs || [];
            if (!currentAPIs.includes(apiId)) {
                updateApp({ selectedAPIs: [...currentAPIs, apiId] });
            }
        } else if (cat === 'data-model' && asset.id) {
            const modelId = asset.id.replace('dm-', '');
            const currentModels = currentApp?.selectedModels || [];
            if (!currentModels.includes(modelId)) {
                updateApp({ selectedModels: [...currentModels, modelId] });
            }
        } else if (cat === 'event' && asset.id) {
            const eventId = asset.id.replace('ev-', '').replace(/-/g, '.');
            const currentEvents = currentApp?.subscribedEvents || [];
            if (!currentEvents.includes(eventId)) {
                updateApp({ subscribedEvents: [...currentEvents, eventId] });
            }
        }

        setAddedFeedback(asset.name);
        setTimeout(() => setAddedFeedback(null), 2000);
        setSelectedAsset(null);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900">Registry</h1>
                    <p className="text-surface-500 mt-1">Discover and explore platform assets — APIs, Tools, Skills, and more.</p>
                </div>
                {addedFeedback && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                        className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium">
                        ✓ "{addedFeedback}" added to current app
                    </motion.div>
                )}
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                    <input type="text" placeholder="Search assets..." value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} className="input pl-12" />
                </div>
                <div className="flex items-center gap-2">
                    <button className="btn-secondary"><Filter className="w-4 h-4" /> Filters</button>
                    <div className="flex items-center border border-surface-200 rounded-lg overflow-hidden">
                        <button onClick={() => setViewMode('grid')}
                            className={`p-2.5 ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-surface-500 hover:bg-surface-50'}`}>
                            <Grid3X3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => setViewMode('list')}
                            className={`p-2.5 ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white text-surface-500 hover:bg-surface-50'}`}>
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                <button onClick={() => handleCategoryChange('all')}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${selectedCategory === 'all' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                        : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                        }`}>
                    All Assets
                    <span className={`px-1.5 py-0.5 rounded-md text-xs ${selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-surface-200 text-surface-500'}`}>
                        {allAssets.length}
                    </span>
                </button>
                {assetCategories.map((category) => (
                    <CategoryTab key={category.id} category={category}
                        isActive={selectedCategory === category.id}
                        onClick={() => handleCategoryChange(category.id)} />
                ))}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-surface-500">
                    Showing <span className="font-medium text-surface-900">{filteredAssets.length}</span> assets
                </p>
            </div>

            {/* Assets Grid/List */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
                <AnimatePresence mode="popLayout">
                    {filteredAssets.map((asset) => (
                        <AssetCard key={asset.id} asset={asset} onClick={setSelectedAsset} />
                    ))}
                </AnimatePresence>
            </div>

            {/* Empty State */}
            {filteredAssets.length === 0 && (
                <div className="text-center py-12">
                    <Database className="w-12 h-12 text-surface-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-surface-900">No assets found</h3>
                    <p className="text-surface-500 mt-1">Try adjusting your search or filters</p>
                </div>
            )}

            {/* Asset Detail Modal */}
            <AnimatePresence>
                {selectedAsset && (
                    <AssetDetail asset={selectedAsset} onClose={() => setSelectedAsset(null)}
                        onUseInWorkbench={handleUseInWorkbench} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default Registry;
