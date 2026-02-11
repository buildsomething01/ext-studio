import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Server, Plus, Search, Power, PowerOff, RefreshCw, Trash2,
    Copy, Clock, Cpu, HardDrive, MemoryStick, MoreVertical,
    Calendar, Package, X,
} from 'lucide-react';
import { hcmSandboxes } from '../data/hcmMockData';

const StatusIndicator = ({ status }) => {
    const styles = {
        running: 'bg-emerald-500 animate-pulse',
        stopped: 'bg-surface-400',
        provisioning: 'bg-amber-500 animate-pulse',
        error: 'bg-red-500',
    };
    return (
        <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${styles[status]}`} />
            <span className="text-sm font-medium capitalize text-surface-600">{status}</span>
        </div>
    );
};

const SandboxCard = ({ sandbox }) => {
    const getTypeColor = (type) => {
        switch (type) {
            case 'development': return 'from-primary-500 to-secondary-500';
            case 'testing': return 'from-amber-500 to-orange-500';
            case 'demo': return 'from-emerald-500 to-teal-500';
            default: return 'from-surface-500 to-surface-600';
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
            <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getTypeColor(sandbox.type)} flex items-center justify-center shadow-lg`}>
                        <Server className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-surface-900">{sandbox.name}</h3>
                            <StatusIndicator status={sandbox.status} />
                        </div>
                        <p className="text-sm text-surface-500 mt-1 capitalize">{sandbox.type} Environment</p>
                    </div>
                </div>
                <button className="btn-ghost p-2"><MoreVertical className="w-4 h-4" /></button>
            </div>

            {/* Resources */}
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-surface-100">
                <div className="flex items-center gap-2"><Cpu className="w-4 h-4 text-surface-400" /><span className="text-sm text-surface-600">{sandbox.resources.cpu}</span></div>
                <div className="flex items-center gap-2"><MemoryStick className="w-4 h-4 text-surface-400" /><span className="text-sm text-surface-600">{sandbox.resources.memory}</span></div>
                <div className="flex items-center gap-2"><HardDrive className="w-4 h-4 text-surface-400" /><span className="text-sm text-surface-600">{sandbox.resources.storage}</span></div>
            </div>

            {sandbox.packages.length > 0 && (
                <div className="mt-4 pt-4 border-t border-surface-100">
                    <div className="flex items-center gap-2 text-sm text-surface-500 mb-2">
                        <Package className="w-4 h-4" /><span>Installed Packages</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {sandbox.packages.map((pkgId) => (
                            <span key={pkgId} className="badge-secondary text-xs">{pkgId.replace('pkg-', '')}</span>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-surface-100">
                <div className="flex items-center gap-4 text-xs text-surface-400">
                    <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Expires {sandbox.expiresAt}</div>
                    <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> Last used {new Date(sandbox.lastActivity).toLocaleDateString()}</div>
                </div>
                <div className="flex items-center gap-1">
                    {sandbox.status === 'running' ? (
                        <button className="btn-ghost p-2 text-amber-600 hover:bg-amber-50"><PowerOff className="w-4 h-4" /></button>
                    ) : (
                        <button className="btn-ghost p-2 text-emerald-600 hover:bg-emerald-50"><Power className="w-4 h-4" /></button>
                    )}
                    <button className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
                    <button className="btn-ghost p-2"><Copy className="w-4 h-4" /></button>
                    <button className="btn-ghost p-2 text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                </div>
            </div>
        </motion.div>
    );
};

const CreateSandboxModal = ({ onClose }) => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
        onClick={onClose}>
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-surface-900">Create New Sandbox</h2>
                <button onClick={onClose} className="p-2 hover:bg-surface-100 rounded-lg"><X className="w-5 h-5 text-surface-500" /></button>
            </div>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Sandbox Name</label>
                    <input type="text" className="input" placeholder="My Development Sandbox" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Type</label>
                    <select className="input">
                        <option value="development">Development</option>
                        <option value="testing">Testing / QA</option>
                        <option value="demo">Demo</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-3">Resources</label>
                    <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 border border-surface-200 rounded-lg text-center cursor-pointer hover:border-primary-500 transition-colors">
                            <Cpu className="w-5 h-5 mx-auto text-surface-500 mb-1" />
                            <div className="text-sm font-medium text-surface-900">2 vCPU</div>
                            <div className="text-xs text-surface-400">Basic</div>
                        </div>
                        <div className="p-3 border-2 border-primary-500 rounded-lg text-center cursor-pointer bg-primary-50">
                            <Cpu className="w-5 h-5 mx-auto text-primary-600 mb-1" />
                            <div className="text-sm font-medium text-surface-900">4 vCPU</div>
                            <div className="text-xs text-primary-600">Standard</div>
                        </div>
                        <div className="p-3 border border-surface-200 rounded-lg text-center cursor-pointer hover:border-primary-500 transition-colors">
                            <Cpu className="w-5 h-5 mx-auto text-surface-500 mb-1" />
                            <div className="text-sm font-medium text-surface-900">8 vCPU</div>
                            <div className="text-xs text-surface-400">Performance</div>
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Expiration</label>
                    <select className="input">
                        <option value="7">7 days</option>
                        <option value="14">14 days</option>
                        <option value="30">30 days</option>
                        <option value="90">90 days</option>
                    </select>
                </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-surface-200">
                <button onClick={onClose} className="btn-secondary">Cancel</button>
                <button className="btn-primary"><Plus className="w-4 h-4" /> Create Sandbox</button>
            </div>
        </motion.div>
    </motion.div>
);

const Sandboxes = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const filteredSandboxes = hcmSandboxes.filter(sandbox =>
        sandbox.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const runningSandboxes = hcmSandboxes.filter(s => s.status === 'running').length;
    const stoppedSandboxes = hcmSandboxes.filter(s => s.status === 'stopped').length;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-surface-900">Sandboxes</h1>
                    <p className="text-surface-500 mt-1">Manage your development and testing environments.</p>
                </div>
                <button onClick={() => setShowCreateModal(true)} className="btn-primary"><Plus className="w-4 h-4" /> Create Sandbox</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center"><Server className="w-5 h-5 text-primary-600" /></div>
                    <div><p className="text-2xl font-bold text-surface-900">{hcmSandboxes.length}</p><p className="text-sm text-surface-500">Total Sandboxes</p></div>
                </div>
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center"><Power className="w-5 h-5 text-emerald-600" /></div>
                    <div><p className="text-2xl font-bold text-surface-900">{runningSandboxes}</p><p className="text-sm text-surface-500">Running</p></div>
                </div>
                <div className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-100 flex items-center justify-center"><PowerOff className="w-5 h-5 text-surface-500" /></div>
                    <div><p className="text-2xl font-bold text-surface-900">{stoppedSandboxes}</p><p className="text-sm text-surface-500">Stopped</p></div>
                </div>
            </div>

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input type="text" placeholder="Search sandboxes..." value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} className="input pl-12" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredSandboxes.map((sandbox) => <SandboxCard key={sandbox.id} sandbox={sandbox} />)}
            </div>

            {filteredSandboxes.length === 0 && (
                <div className="text-center py-12">
                    <Server className="w-12 h-12 text-surface-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-surface-900">No sandboxes found</h3>
                    <p className="text-surface-500 mt-1">Create your first sandbox to start developing</p>
                </div>
            )}

            <AnimatePresence>
                {showCreateModal && <CreateSandboxModal onClose={() => setShowCreateModal(false)} />}
            </AnimatePresence>
        </div>
    );
};

export default Sandboxes;
