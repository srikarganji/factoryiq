import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccessDenied = () => {
    return (
        <div className="flex flex-col items-center justify-center h-[70vh] text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-white dark:bg-dark-card p-10 rounded-2xl shadow-sm border border-red-100 dark:border-red-900/30 max-w-md w-full">
                <div className="bg-red-50 dark:bg-red-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldAlert className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h1>
                <p className="text-gray-500 dark:text-gray-400 mb-8">
                    You do not have permission to view this page. Your role restricts access to this module.
                </p>
                <Link
                    to="/dashboard"
                    className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors inline-block"
                >
                    Return to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default AccessDenied;
