import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import useAuthStore from '../store/authStore';

const Layout = ({ toggleTheme, currentTheme }) => {
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-dark-bg font-sans overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header toggleTheme={toggleTheme} currentTheme={currentTheme} />
                <main className="flex-1 overflow-y-auto p-6 focus:outline-none">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
