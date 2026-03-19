import React from 'react';
import { PackageOpen } from 'lucide-react';

const GenericPage = ({ title, description }) => {
    return (
        <div className="flex flex-col items-center justify-center h-[70vh] text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-white dark:bg-dark-card p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border max-w-md w-full hover:shadow-lg transition-all">
                <div className="bg-primary-50 dark:bg-primary-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <PackageOpen className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
                <p className="text-gray-500 dark:text-gray-400 mb-8">{description}</p>
                <button className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                    Configure Module
                </button>
            </div>
        </div>
    );
};

export default GenericPage;
