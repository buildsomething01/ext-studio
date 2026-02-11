import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Bell, User, ChevronDown, Terminal, BookOpen, HelpCircle, LogOut,
} from 'lucide-react';

const TopNav = () => {
    const [searchFocused, setSearchFocused] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    const notifications = [
        { id: 1, title: 'Package build completed', message: 'PTO Automation Suite v1.2.1', time: '5m ago', type: 'success' },
        { id: 2, title: 'Sandbox expiring soon', message: 'Demo Environment expires in 3 days', time: '1h ago', type: 'warning' },
        { id: 3, title: 'New API version available', message: 'Employee Core API v2.6.0', time: '3h ago', type: 'info' },
    ];

    return (
        <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-6 shadow-sm">
            {/* Search */}
            <div className="relative flex-1 max-w-xl">
                <motion.div
                    animate={{
                        boxShadow: searchFocused
                            ? '0 0 0 3px rgba(99, 102, 241, 0.2)'
                            : '0 0 0 0px rgba(99, 102, 241, 0)'
                    }}
                    className="relative rounded-xl overflow-hidden"
                >
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                    <input
                        type="text"
                        placeholder="Search APIs, tools, packages..."
                        className="w-full pl-12 pr-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-surface-900 placeholder-surface-400 focus:outline-none focus:border-primary-500 transition-all duration-200"
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-surface-400">
                        <kbd className="px-1.5 py-0.5 bg-surface-200 rounded text-surface-500 font-mono">⌘</kbd>
                        <kbd className="px-1.5 py-0.5 bg-surface-200 rounded text-surface-500 font-mono">K</kbd>
                    </div>
                </motion.div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 ml-6">
                <button className="btn-ghost p-2.5 rounded-xl"><BookOpen className="w-5 h-5" /></button>
                <button className="btn-ghost p-2.5 rounded-xl"><Terminal className="w-5 h-5" /></button>

                {/* Notifications */}
                <div className="relative">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="btn-ghost p-2.5 rounded-xl relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                    </button>
                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-surface-200 shadow-xl z-50"
                            >
                                <div className="p-4 border-b border-surface-200">
                                    <h3 className="font-semibold text-surface-900">Notifications</h3>
                                </div>
                                <div className="max-h-80 overflow-y-auto scrollbar-thin">
                                    {notifications.map((notif) => (
                                        <div key={notif.id} className="p-4 hover:bg-surface-50 cursor-pointer border-b border-surface-100 last:border-0">
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 mt-2 rounded-full ${notif.type === 'success' ? 'bg-emerald-500' : notif.type === 'warning' ? 'bg-amber-500' : 'bg-primary-500'}`} />
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-medium text-sm text-surface-900">{notif.title}</p>
                                                    <p className="text-sm text-surface-500 truncate">{notif.message}</p>
                                                    <p className="text-xs text-surface-400 mt-1">{notif.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* User Menu */}
                <div className="relative ml-2">
                    <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-xl hover:bg-surface-100 transition-colors duration-200">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-semibold text-sm">N</div>
                        <div className="text-left hidden sm:block">
                            <p className="text-sm font-medium text-surface-900">Niranjan</p>
                            <p className="text-xs text-surface-500">Developer</p>
                        </div>
                        <ChevronDown className="w-4 h-4 text-surface-400" />
                    </button>
                    <AnimatePresence>
                        {showUserMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-surface-200 shadow-xl z-50 py-2"
                            >
                                <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors"><User className="w-4 h-4" /><span>Profile</span></a>
                                <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors"><HelpCircle className="w-4 h-4" /><span>Help & Support</span></a>
                                <div className="my-2 border-t border-surface-200" />
                                <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors"><LogOut className="w-4 h-4" /><span>Sign Out</span></a>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {(showNotifications || showUserMenu) && (
                <div className="fixed inset-0 z-40" onClick={() => { setShowNotifications(false); setShowUserMenu(false); }} />
            )}
        </header>
    );
};

export default TopNav;
