import React, { useState } from 'react';
import { ShieldAlert, Plus, Search } from 'lucide-react';

const Quality = () => {
    const [issues, setIssues] = useState([
        { id: 'NCR-001', type: 'Non-Conformance', description: 'Dimensional failure on Part Alpha', severity: 'High', status: 'Open', date: '2026-03-18' },
        { id: 'CAPA-042', type: 'Corrective Action', description: 'Inconsistent painting finish', severity: 'Medium', status: 'In Progress', date: '2026-03-15' },
        { id: 'NCR-002', type: 'Non-Conformance', description: 'Missing screws assembly pkg', severity: 'Low', status: 'Closed', date: '2026-03-10' }
    ]);

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ description: '', severity: 'Medium', type: 'Non-Conformance' });

    const handleCreate = (e) => {
        e.preventDefault();
        const newIssue = {
            id: `${formData.type === 'Non-Conformance' ? 'NCR' : 'CAPA'}-09${issues.length + 1}`,
            type: formData.type,
            description: formData.description,
            severity: formData.severity,
            status: 'Open',
            date: new Date().toISOString().split('T')[0]
        };
        setIssues([newIssue, ...issues]);
        setShowForm(false);
        setFormData({ description: '', severity: 'Medium', type: 'Non-Conformance' });
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Quality Management</h1>
                <button onClick={() => setShowForm(!showForm)} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center shadow-sm">
                    <ShieldAlert className="h-4 w-4 mr-2" /> Report Issue
                </button>
            </div>

            {showForm && (
                <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-gray-100 dark:border-dark-border animate-in slide-in-from-top-4 duration-300">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Log New Quality Issue</h3>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Issue Type</label>
                                <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white">
                                    <option>Non-Conformance</option>
                                    <option>Corrective Action</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Severity</label>
                                <select value={formData.severity} onChange={e => setFormData({ ...formData, severity: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white">
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                    <option>Critical</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                            <input type="text" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <div className="flex justify-end">
                            <button type="submit" className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">Submit Report</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference Code</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border">
                            {issues.map(issue => (
                                <tr key={issue.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">{issue.id}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{issue.description} <span className="block text-xs text-gray-500 mt-1">{issue.type} | {issue.date}</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${issue.severity === 'Critical' || issue.severity === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {issue.severity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            value={issue.status}
                                            onChange={(e) => setIssues(issues.map(i => i.id === issue.id ? { ...i, status: e.target.value } : i))}
                                            className="text-sm bg-transparent border-none text-primary-600 dark:text-primary-400 font-medium cursor-pointer focus:ring-0 p-0"
                                        >
                                            <option>Open</option>
                                            <option>In Progress</option>
                                            <option>Closed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Quality;
