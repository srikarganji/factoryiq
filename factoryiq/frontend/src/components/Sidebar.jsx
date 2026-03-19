import React from 'react';
import { NavLink } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import {
    LayoutDashboard, FolderKanban, Activity, ShieldCheck,
    Truck, Wrench, FileText, BarChart, Settings
} from 'lucide-react';

const allNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Customer', 'Internal'] },
    { name: 'Projects', href: '/projects', icon: FolderKanban, roles: ['Admin', 'Customer'] },
    { name: 'Production', href: '/production', icon: Activity, roles: ['Admin', 'Internal'] },
    { name: 'Quality', href: '/quality', icon: ShieldCheck, roles: ['Admin', 'Internal'] },
    { name: 'Supply Chain', href: '/supply', icon: Truck, roles: ['Admin', 'Customer', 'Internal'] },
    { name: 'After-Sales', href: '/service', icon: Wrench, roles: ['Admin', 'Customer'] },
    { name: 'Documents', href: '/documents', icon: FileText, roles: ['Admin', 'Customer'] },
    { name: 'Analytics', href: '/analytics', icon: BarChart, roles: ['Admin', 'Internal'] },
];

const Sidebar = () => {
    const user = useAuthStore(state => state.user);

    const navigation = allNavItems.filter(item => item.roles.includes(user?.role));

    return (
        <div className="flex-shrink-0 w-64 bg-white dark:bg-dark-card border-r border-gray-200 dark:border-dark-border flex flex-col h-screen sticky top-0">
            <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-dark-border">
                <div className="flex items-center gap-2">
                    <div className="bg-primary-600 p-1.5 rounded-lg">
                        <Activity className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
                        FactoryIQ
                    </span>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {navigation.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                            `group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive
                                ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400'
                                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800'
                            }`
                        }
                    >
                        <item.icon className="flex-shrink-0 -ml-1 mr-3 h-5 w-5" />
                        <span className="truncate">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-200 dark:border-dark-border">
                <div className="mb-4 px-3 py-2 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-dark-border flex justify-between items-center">
                    <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Role</p>
                        <p className="text-sm font-bold text-primary-600 dark:text-primary-400">{user?.role || 'Guest'}</p>
                    </div>
                </div>

                <NavLink
                    to="/settings"
                    className="group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800"
                >
                    <Settings className="flex-shrink-0 -ml-1 mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                    <span className="truncate">Settings</span>
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
