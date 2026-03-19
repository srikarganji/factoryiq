import React, { useEffect, useState } from 'react';
import { Plus, Search, Filter, Trash2, Edit, X } from 'lucide-react';
import axios from 'axios';
import useAuthStore from '../store/authStore';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ text: '', type: '' });
    const user = useAuthStore(state => state.user);

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', status: 'Green' });
    const [saving, setSaving] = useState(false);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('/api/projects', {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setProjects(data);
        } catch (error) {
            console.error("Error fetching projects", error);
            setMessage({ text: 'Error fetching projects from server.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
        // eslint-disable-next-line
    }, [user]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`/api/projects/${id}`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setMessage({ text: 'Project deleted successfully.', type: 'success' });
                fetchProjects();
            } catch (error) {
                setMessage({ text: error.response?.data?.message || 'Failed to delete project.', type: 'error' });
            }
        }
    };

    const handleOpenModal = (project = null) => {
        if (project) {
            setFormData({ name: project.name, description: project.description || '', status: project.status });
            setEditingId(project._id);
        } else {
            setFormData({ name: '', description: '', status: 'Green' });
            setEditingId(null);
        }
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editingId) {
                await axios.put(`/api/projects/${editingId}`, formData, { headers: { Authorization: `Bearer ${user.token}` } });
                setMessage({ text: 'Project updated successfully.', type: 'success' });
            } else {
                await axios.post('/api/projects', formData, { headers: { Authorization: `Bearer ${user.token}` } });
                setMessage({ text: 'Project created successfully.', type: 'success' });
            }
            setShowModal(false);
            fetchProjects();
        } catch (error) {
            setMessage({ text: error.response?.data?.message || 'Failed to save project.', type: 'error' });
        } finally {
            setSaving(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Green': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'Yellow': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'Red': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {message.text && (
                <div className={`p-4 rounded-lg flex items-center justify-between shadow-sm animate-in slide-in-from-top-2 ${message.type === 'error' ? 'bg-red-50 text-red-700 dark:bg-red-900/40 dark:text-red-300 border border-red-200 dark:border-red-800' : 'bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-300 border border-green-200 dark:border-green-800'}`}>
                    <p className="text-sm font-medium">{message.text}</p>
                    <button onClick={() => setMessage({ text: '', type: '' })} className="text-lg font-bold opacity-70 hover:opacity-100">&times;</button>
                </div>
            )}

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Active Projects</h1>
                {user.role === 'Admin' && (
                    <button onClick={() => handleOpenModal()} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center shadow-sm">
                        <Plus className="h-4 w-4 mr-2" />
                        New Project
                    </button>
                )}
            </div>

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                <div className="p-4 border-b border-gray-200 dark:border-dark-border flex flex-col sm:flex-row justify-between gap-4">
                    <div className="relative max-w-md w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search projects..."
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500"
                        />
                    </div>
                    <button className="flex items-center px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                        <Filter className="h-4 w-4 mr-2" /> Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Project Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Manager</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Start Date</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border animate-in slide-in-from-bottom-2 duration-500">
                            {loading ? (
                                <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400 text-sm animate-pulse">Loading projects data...</td></tr>
                            ) : projects.length === 0 ? (
                                <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">No active projects found.</td></tr>
                            ) : (
                                projects.map((project) => (
                                    <tr key={project._id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{project.name}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{project.description}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(project.status)}`}>
                                                {project.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                            {project.manager?.name || 'Unassigned'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                            {new Date(project.startDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                            {user.role === 'Admin' ? (
                                                <>
                                                    <button onClick={() => handleOpenModal(project)} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300 p-1 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"><Edit className="h-4 w-4" /></button>
                                                    <button onClick={() => handleDelete(project._id)} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"><Trash2 className="h-4 w-4" /></button>
                                                </>
                                            ) : (
                                                <button className="text-primary-600 hover:text-primary-900 dark:text-primary-400 px-3 py-1 bg-primary-50 dark:bg-primary-900/20 rounded-lg">View</button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-dark-card rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100 dark:border-dark-border animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{editingId ? 'Edit Project' : 'New Project'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 bg-gray-100 dark:bg-slate-800 rounded-full p-2 transition-colors">
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Project Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500"
                                    rows="3"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500"
                                >
                                    <option value="Green">Green (On Track)</option>
                                    <option value="Yellow">Yellow (At Risk)</option>
                                    <option value="Red">Red (Off Track)</option>
                                </select>
                            </div>
                            <div className="pt-4 flex justify-end space-x-3 border-t border-gray-100 dark:border-dark-border mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                    Cancel
                                </button>
                                <button type="submit" disabled={saving} className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center shadow-sm shadow-primary-600/20">
                                    {saving ? 'Saving...' : 'Save Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
