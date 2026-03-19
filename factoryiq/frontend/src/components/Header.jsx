import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Sun, Moon, User as UserIcon, LogOut, ArrowRight, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import axios from 'axios';

const Header = ({ toggleTheme, currentTheme }) => {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    const searchRef = useRef(null);
    const notifRef = useRef(null);

    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [showNotifDropdown, setShowNotifDropdown] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) setShowSearchDropdown(false);
            if (notifRef.current && !notifRef.current.contains(event.target)) setShowNotifDropdown(false);
        };
        document.addEventListener("mousedown", handleClickOutside);

        if (user?.token) {
            axios.get('/api/notifications', { headers: { Authorization: `Bearer ${user.token}` } })
                .then(res => setNotifications(res.data))
                .catch(console.error);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [user]);

    const handleSearch = async (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        if (query.trim().length > 1) {
            setShowSearchDropdown(true);
            setIsSearching(true);
            try {
                const { data } = await axios.get(`/api/search?q=${query}`, {
                    headers: { Authorization: `Bearer ${user?.token}` }
                });
                setSearchResults(data);
            } catch (err) {
                setSearchResults([]);
            } finally { setIsSearching(false); }
        } else {
            setShowSearchDropdown(false);
            setSearchResults([]);
        }
    };

    const markAsRead = async (id, link) => {
        try {
            await axios.put(`/api/notifications/${id}/read`, {}, { headers: { Authorization: `Bearer ${user.token}` } });
            setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
            setShowNotifDropdown(false);
            if (link) navigate(link);
        } catch (err) { console.error("Failed to mark read"); }
    };

    const handleLogout = () => {
        console.log("Logout Clicked: Clearing state and forcing redirect...");
        setShowLogoutConfirm(false);
        logout(); // Clearing state
        // Redirect to login page to prevent Back-button dashboard caching
        window.location.href = '/login';
    };

    return (
        <>
            <header className="h-16 bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm transition-colors">
                <div className="flex-1 flex items-center">
                    <div className="max-w-md w-full relative group" ref={searchRef}>
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className={`h-5 w-5 transition-colors ${showSearchDropdown ? 'text-primary-500' : 'text-gray-400 group-focus-within:text-primary-500'}`} />
                        </div>
                        <input type="text" value={searchQuery} onChange={handleSearch} onFocus={() => searchQuery.trim().length > 1 && setShowSearchDropdown(true)} placeholder="Search projects..." className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 text-sm" />

                        {showSearchDropdown && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl shadow-xl overflow-hidden z-50">
                                {isSearching ? <div className="p-4 text-center text-sm">Searching...</div> : searchResults.length > 0 ? (
                                    <ul className="divide-y divide-gray-100 dark:divide-dark-border max-h-[60vh] overflow-y-auto">
                                        {searchResults.map((result) => (
                                            <li key={result.id} onClick={() => { setShowSearchDropdown(false); setSearchQuery(''); navigate(result.url); }} className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer group">
                                                <div className="overflow-hidden">
                                                    <p className="text-sm font-medium">{result.title}</p>
                                                    <span className="text-xs text-gray-500">{result.type}</span>
                                                </div>
                                                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-primary-500" />
                                            </li>
                                        ))}
                                    </ul>
                                ) : <div className="p-4 text-center text-sm text-gray-500">No results.</div>}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <button onClick={toggleTheme} className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
                        {currentTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>

                    <div className="relative" ref={notifRef}>
                        <button onClick={() => setShowNotifDropdown(!showNotifDropdown)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full relative" >
                            <Bell className="h-5 w-5" />
                            {notifications.filter(n => !n.read).length > 0 && <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">{notifications.filter(n => !n.read).length}</span>}
                        </button>

                        {showNotifDropdown && (
                            <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-dark-card border border-gray-200 rounded-xl shadow-xl z-50">
                                {/* Notification Content Truncated for Viewport Optimization */}
                                <div className="p-4"><p className="text-sm font-bold">Notifications Enabled</p></div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-3 border-l pl-4">
                        <Link to="/profile" className="p-2 rounded-lg hover:bg-gray-50 group">
                            <div className="h-8 w-8 rounded-full bg-primary-100 flex justify-center items-center text-primary-700">
                                <UserIcon className="h-4 w-4" />
                            </div>
                        </Link>
                        <button onClick={() => setShowLogoutConfirm(true)} className="p-2 rounded-lg hover:bg-red-50 group" title="Logout">
                            <div className="h-8 w-8 rounded-full bg-red-100 flex justify-center items-center text-red-600">
                                <LogOut className="h-4 w-4" />
                            </div>
                        </button>
                    </div>
                </div>
            </header>

            {showLogoutConfirm && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-2xl max-w-sm w-full">
                        <h3 className="text-xl font-bold mb-6">Confirm Logout</h3>
                        <div className="flex justify-end space-x-3">
                            <button onClick={() => setShowLogoutConfirm(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
                            <button id="trigger-logout-btn" onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm">Logout</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
