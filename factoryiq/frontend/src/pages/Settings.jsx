import React, { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import { User, Lock, Bell, Users, CheckCircle2, ShieldAlert, Loader2 } from 'lucide-react';

const Settings = () => {
    const user = useAuthStore(state => state.user);
    const login = useAuthStore(state => state.login);
    const [activeTab, setActiveTab] = useState('profile');

    // UI States
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    // Profile Data
    const [profileData, setProfileData] = useState({ name: '', email: '', role: '' });

    // Password Data
    const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

    // Notifications Data
    const [preferences, setPreferences] = useState({ emailNotifications: true, inAppNotifications: true });

    // Admin Users List
    const [systemUsers, setSystemUsers] = useState([]);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await axios.get('/api/auth/profile', { headers: { Authorization: `Bearer ${user.token}` } });
                setProfileData({ ...profileData, name: data.name, email: data.email, role: data.role });
                if (data.preferences) setPreferences(data.preferences);
            } catch (err) {
                console.error("Failed to load profile", err);
            }
        };
        fetchSettings();

        if (user?.role === 'Admin') {
            axios.get('/api/auth/users', { headers: { Authorization: `Bearer ${user.token}` } })
                .then(res => setSystemUsers(res.data))
                .catch(err => console.error("Failed to load users", err));
        }
    }, [user.token, user.role]);

    const showMessage = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage({ text: '', type: '' }), 4000);
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.put('/api/auth/profile', { name: profileData.name }, { headers: { Authorization: `Bearer ${user.token}` } });
            login(data); // update local storage state natively
            showMessage('Profile updated successfully!');
        } catch (err) {
            showMessage(err.response?.data?.message || 'Failed to update profile', 'error');
        } finally { setLoading(false); }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return showMessage('New passwords do not match', 'error');
        }
        if (passwordData.newPassword.length < 6) {
            return showMessage('Password must be at least 6 characters', 'error');
        }

        setLoading(true);
        try {
            await axios.put('/api/auth/password', { oldPassword: passwordData.oldPassword, newPassword: passwordData.newPassword }, { headers: { Authorization: `Bearer ${user.token}` } });
            showMessage('Password changed securely!');
            setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            showMessage(err.response?.data?.message || 'Invalid current password', 'error');
        } finally { setLoading(false); }
    };

    const handlePreferencesUpdate = async (key, value) => {
        const newPrefs = { ...preferences, [key]: value };
        setPreferences(newPrefs);

        try {
            await axios.put('/api/auth/preferences', newPrefs, { headers: { Authorization: `Bearer ${user.token}` } });
            showMessage('Notification preferences saved');
        } catch (err) {
            showMessage('Failed to save preferences', 'error');
        }
    };

    const tabs = [
        { id: 'profile', name: 'Profile Information', icon: User },
        { id: 'security', name: 'Account Security', icon: Lock },
        { id: 'notifications', name: 'Notifications', icon: Bell },
        ...(user?.role === 'Admin' ? [{ id: 'admin', name: 'User Management', icon: Users }] : [])
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">System Settings</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your account configurations and preferences.</p>
            </div>

            {message.text && (
                <div className={`p-4 rounded-xl flex items-center shadow-sm ${message.type === 'error' ? 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-100 dark:border-red-900/50' : 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-100 dark:border-green-900/50'}`}>
                    {message.type === 'error' ? <ShieldAlert className="h-5 w-5 mr-3" /> : <CheckCircle2 className="h-5 w-5 mr-3" />}
                    <span className="font-medium text-sm">{message.text}</span>
                </div>
            )}

            <div className="flex flex-col lg:flex-row gap-6">

                {/* Sidebar Tabs */}
                <div className="lg:w-64 flex-shrink-0">
                    <nav className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${activeTab === tab.id ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/50 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-800/30' : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-800/50'}`}
                            >
                                <tab.icon className={`mr-3 h-5 w-5 ${activeTab === tab.id ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500'}`} />
                                {tab.name}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border p-6 md:p-8">

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Profile Settings</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Update your basic application identifiers.</p>
                            </div>
                            <form onSubmit={handleProfileUpdate} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                                    <input type="text" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} className="block w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 transition-shadow" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                                    <input type="email" value={profileData.email} disabled className="block w-full px-4 py-2 border border-gray-200 dark:border-dark-border rounded-lg bg-gray-100 dark:bg-slate-800/70 text-gray-500 cursor-not-allowed" />
                                    <p className="mt-1 text-xs text-gray-500">Email altering is blocked for verified accounts.</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">System Role</label>
                                    <input type="text" value={profileData.role} disabled className="block w-full px-4 py-2 border border-gray-200 dark:border-dark-border rounded-lg bg-gray-100 dark:bg-slate-800/70 text-gray-500 font-semibold cursor-not-allowed" />
                                </div>
                                <div className="pt-4">
                                    <button type="submit" disabled={loading} className="flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm disabled:opacity-50">
                                        {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null} Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Account Security</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Ensure your account is using a long, random password to stay secure.</p>
                            </div>
                            <form onSubmit={handlePasswordUpdate} className="space-y-4 max-w-lg">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                                    <input type="password" value={passwordData.oldPassword} onChange={e => setPasswordData({ ...passwordData, oldPassword: e.target.value })} className="block w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 transition-shadow" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                                    <input type="password" value={passwordData.newPassword} onChange={e => setPasswordData({ ...passwordData, newPassword: e.target.value })} minLength={6} className="block w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 transition-shadow" required />
                                    <p className="mt-1 text-xs text-gray-500">Minimum 6 characters required.</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                                    <input type="password" value={passwordData.confirmPassword} onChange={e => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} className="block w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 transition-shadow" required />
                                </div>
                                <div className="pt-4">
                                    <button type="submit" disabled={loading} className="flex items-center justify-center bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-sm disabled:opacity-50">
                                        {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null} Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Notification Preferences</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Decide how FactoryIQ alerts you about critical workflows.</p>
                            </div>
                            <div className="max-w-xl space-y-4">
                                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-border rounded-xl bg-gray-50 dark:bg-slate-800/50">
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">Email Notifications</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Receive periodic reports and direct updates to your inbox.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={preferences.emailNotifications} onChange={e => handlePreferencesUpdate('emailNotifications', e.target.checked)} />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                                    </label>
                                </div>
                                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-dark-border rounded-xl bg-gray-50 dark:bg-slate-800/50">
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">In-App Notifications</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Live alerts inside the portal header bell icon.</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={preferences.inAppNotifications} onChange={e => handlePreferencesUpdate('inAppNotifications', e.target.checked)} />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Admin Tab */}
                    {activeTab === 'admin' && user?.role === 'Admin' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">User Management Hierarchy</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Globally oversight all authorized and seeded accounts.</p>
                            </div>
                            <div className="overflow-x-auto border border-gray-200 dark:border-dark-border rounded-xl">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                                    <thead className="bg-gray-50 dark:bg-slate-800/50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border">
                                        {systemUsers.map((sysUser) => (
                                            <tr key={sysUser._id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{sysUser.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{sysUser.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${sysUser.role === 'Admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' : sysUser.role === 'Customer' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
                                                        {sysUser.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    {sysUser.isVerified === false ? (
                                                        <span className="text-yellow-600 dark:text-yellow-500 flex items-center font-medium"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-2"></div> Unverified</span>
                                                    ) : (
                                                        <span className="text-green-600 dark:text-green-500 flex items-center font-medium"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
