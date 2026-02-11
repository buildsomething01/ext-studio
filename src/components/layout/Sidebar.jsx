import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Database, Wrench, Package, Server, FolderGit2,
    Settings, ChevronLeft, ChevronRight, Sparkles,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/registry', label: 'Registry', icon: Database },
    { path: '/workbench', label: 'App Workspace', icon: Wrench, showAppDot: true },
    { path: '/packages', label: 'Packages', icon: Package },
    { path: '/sandboxes', label: 'Sandboxes', icon: Server },
    { path: '/app-repository', label: 'App Repository', icon: FolderGit2 },
];

const Sidebar = ({ collapsed, onToggle }) => {
    const location = useLocation();
    const { currentAppId } = useAppContext();

    return (
        <motion.aside
            initial={false}
            animate={{ width: collapsed ? 72 : 256 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="relative flex flex-col h-full bg-white border-r border-surface-200 shadow-sm"
        >
            {/* Logo */}
            <div className="flex items-center h-16 px-4 border-b border-surface-200">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.15 }}
                                className="flex flex-col"
                            >
                                <span className="font-bold text-lg text-surface-900">Developer</span>
                                <span className="text-xs text-primary-500 font-medium -mt-1">Studio</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
                {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.path);
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path} to={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                ? 'bg-primary-50 text-primary-600 font-medium shadow-sm'
                                : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
                                }`}
                        >
                            <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-500' : ''}`} />
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }} transition={{ duration: 0.15 }}
                                        className="whitespace-nowrap overflow-hidden flex items-center gap-1.5">
                                        {item.label}
                                        {item.showAppDot && currentAppId && (
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" title="App open" />
                                        )}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                            {isActive && (
                                <motion.div layoutId="activeNav"
                                    className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Settings */}
            <div className="p-3 border-t border-surface-200">
                <NavLink to="/settings"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-surface-600 hover:bg-surface-100 hover:text-surface-900">
                    <Settings className="w-5 h-5 flex-shrink-0" />
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }} transition={{ duration: 0.15 }}
                                className="whitespace-nowrap overflow-hidden">
                                Settings
                            </motion.span>
                        )}
                    </AnimatePresence>
                </NavLink>
            </div>

            {/* Collapse Toggle */}
            <button onClick={onToggle}
                className="absolute -right-3 top-20 w-6 h-6 bg-white border border-surface-200 rounded-full flex items-center justify-center text-surface-500 hover:text-surface-700 hover:bg-surface-50 transition-all duration-200 shadow-sm">
                {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
        </motion.aside>
    );
};

export default Sidebar;
