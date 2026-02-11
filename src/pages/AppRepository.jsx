import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    GitBranch, Search, ArrowRight, CheckCircle, Clock, AlertCircle,
    ChevronRight, Package, Rocket, Server,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const envSteps = ['dev', 'test', 'prod'];
const envLabels = { dev: 'Development', test: 'Testing', prod: 'Production' };

const statusIcon = {
    deployed: <CheckCircle className="w-4 h-4 text-emerald-500" />,
    pending: <Clock className="w-4 h-4 text-amber-500" />,
    'not-deployed': <div className="w-4 h-4 rounded-full border-2 border-surface-300" />,
};

const EnvironmentPipeline = ({ environments, appId, onPromote }) => (
    <div className="flex items-center gap-2">
        {envSteps.map((env, idx) => {
            const envStatus = environments[env] || 'not-deployed';
            const canPromote = envStatus === 'not-deployed' &&
                (idx === 0 || environments[envSteps[idx - 1]] === 'deployed');
            return (
                <div key={env} className="flex items-center gap-2">
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${envStatus === 'deployed' ? 'bg-emerald-50 border-emerald-200' :
                            envStatus === 'pending' ? 'bg-amber-50 border-amber-200' :
                                'bg-surface-50 border-surface-200'
                        }`}>
                        {statusIcon[envStatus]}
                        <div>
                            <div className="text-xs font-medium capitalize">{envLabels[env]}</div>
                            <div className="text-xs text-surface-400 capitalize">{envStatus.replace('-', ' ')}</div>
                        </div>
                        {canPromote && (
                            <button onClick={() => onPromote(appId, env)}
                                className="ml-2 text-xs px-2 py-1 bg-primary-500 text-white rounded hover:bg-primary-600 transition-colors">
                                Deploy
                            </button>
                        )}
                    </div>
                    {idx < envSteps.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-surface-300 flex-shrink-0" />
                    )}
                </div>
            );
        })}
    </div>
);

const AppRepository = () => {
    const { apps, promoteApp } = useAppContext();
    const [search, setSearch] = useState('');

    const deployedApps = apps.filter(app =>
        app.status === 'deployed' && app.name?.toLowerCase().includes(search.toLowerCase())
    );
    const draftApps = apps.filter(app =>
        app.status === 'draft' && app.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto animate-fade-in space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-surface-900 flex items-center gap-2">
                    <Rocket className="w-7 h-7 text-primary-500" /> App Repository
                </h1>
                <p className="text-surface-500 text-sm mt-1">Deployment pipelines and environment management</p>
            </div>

            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input type="text" placeholder="Search apps..."
                    className="input pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            {/* Deployed Apps */}
            {deployedApps.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-surface-900 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500" /> Active Deployments
                    </h2>
                    {deployedApps.map((app) => (
                        <motion.div key={app.id} whileHover={{ y: -1 }}
                            className="card p-5 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                                        <Package className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-surface-900">{app.name}</h3>
                                        <div className="text-xs text-surface-400">v{app.version} • {app.author} • Updated {app.updatedAt}</div>
                                    </div>
                                </div>
                            </div>
                            <EnvironmentPipeline environments={app.environments} appId={app.id} onPromote={promoteApp} />
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Draft/Pending */}
            {draftApps.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-surface-900 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-amber-500" /> Drafts (Not Deployed)
                    </h2>
                    {draftApps.map((app) => (
                        <div key={app.id} className="card p-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                                    <Package className="w-5 h-5 text-amber-600" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-surface-900">{app.name || 'Untitled'}</h3>
                                    <div className="text-xs text-surface-400">v{app.version} • {app.author}</div>
                                </div>
                                <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">Draft</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {deployedApps.length === 0 && draftApps.length === 0 && (
                <div className="text-center py-16">
                    <Rocket className="w-12 h-12 text-surface-300 mx-auto mb-4" />
                    <h3 className="font-semibold text-surface-900 mb-1">No apps yet</h3>
                    <p className="text-surface-500 text-sm">Build and deploy an app from the Workbench to see it here</p>
                </div>
            )}
        </div>
    );
};

export default AppRepository;
