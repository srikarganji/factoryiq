import React, { useState } from 'react';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import { User, Mail, Lock, Briefcase } from 'lucide-react';

const Profile = () => {
    const user = useAuthStore(state => state.user);
    const login = useAuthStore(state => state.login);

    const [formData, setFormData] = useState({
        name: user?.name || '',
        password: ''
    });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.put('/api/auth/profile', formData, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            login({ ...user, name: data.name });
            setMessage({ text: 'Profile updated successfully!', type: 'success' });
            setFormData({ ...formData, password: '' });
        } catch (error) {
            setMessage({ text: error.response?.data?.message || 'Failed to update profile', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Profile</h1>

            {message.text && (
                <div className={`p-4 rounded-lg flex items-center justify-between ${message.type === 'error' ? 'bg-red-50 text-red-700 dark:bg-red-900/40 dark:text-red-300 border border-red-200 dark:border-red-800' : 'bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-300 border border-green-200 dark:border-green-800'}`}>
                    <p className="text-sm font-medium">{message.text}</p>
                    <button onClick={() => setMessage({ text: '', type: '' })} className="font-bold opacity-70 hover:opacity-100">&times;</button>
                </div>
            )}

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User className="h-5 w-5 text-gray-400" /></div>
                                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg dark:bg-slate-800 dark:border-dark-border dark:text-white focus:ring-primary-500" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role (Read-Only)</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Briefcase className="h-5 w-5 text-gray-400" /></div>
                                <input type="text" value={user?.role || ''} readOnly className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-100 dark:bg-slate-900 dark:border-dark-border dark:text-gray-400 cursor-not-allowed" />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address (Read-Only)</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-gray-400" /></div>
                                <input type="email" value={user?.email || ''} readOnly className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-100 dark:bg-slate-900 dark:border-dark-border dark:text-gray-400 cursor-not-allowed" />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password (leave blank to keep current)</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-400" /></div>
                                <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} placeholder="Enter new password" minLength={6} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg dark:bg-slate-800 dark:border-dark-border dark:text-white focus:ring-primary-500" />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={loading} className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50">
                            {loading ? 'Saving...' : 'Save Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
