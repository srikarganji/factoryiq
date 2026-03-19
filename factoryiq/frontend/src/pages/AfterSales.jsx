import React, { useState } from 'react';
import { Wrench, Plus, Search, CheckCircle, Clock } from 'lucide-react';

const AfterSales = () => {
    const [tickets, setTickets] = useState([
        { id: 'RMA-9021', customer: 'TechCorp USA', product: 'Assembly A', issue: 'Power failure', status: 'In Repair', date: '2026-03-19' },
        { id: 'RMA-9022', customer: 'Global Robotics', product: 'Motor X', issue: 'Bearing noise', status: 'Received', date: '2026-03-20' },
        { id: 'RMA-9020', customer: 'Volt Industries', product: 'Circuit Board', issue: 'Burnt resistor', status: 'Completed', date: '2026-03-15' }
    ]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ customer: '', product: '', issue: '' });

    const handleCreate = (e) => {
        e.preventDefault();
        setTickets([
            { id: `RMA-90${23 + tickets.length}`, ...formData, status: 'Received', date: new Date().toISOString().split('T')[0] },
            ...tickets
        ]);
        setFormData({ customer: '', product: '', issue: '' });
        setShowForm(false);
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">After-Sales & Warranty</h1>
                <button onClick={() => setShowForm(!showForm)} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center shadow-sm">
                    <Plus className="h-4 w-4 mr-2" /> New RMA Request
                </button>
            </div>

            {showForm && (
                <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-gray-100 dark:border-dark-border animate-in slide-in-from-top-4 duration-300">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Submit Return Merchandise Authorization (RMA)</h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Customer Name</label>
                            <input type="text" value={formData.customer} onChange={e => setFormData({ ...formData, customer: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Model</label>
                            <input type="text" value={formData.product} onChange={e => setFormData({ ...formData, product: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Issue Description</label>
                            <textarea value={formData.issue} onChange={e => setFormData({ ...formData, issue: e.target.value })} rows="3" className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <div className="md:col-span-2 flex justify-end">
                            <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">Submit Request</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RMA #</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer & Product</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border">
                            {tickets.map(ticket => (
                                <tr key={ticket.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">{ticket.id}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                                        <div className="font-semibold text-gray-900 dark:text-white">{ticket.customer}</div>
                                        <div>{ticket.product} - {ticket.issue}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center w-max ${ticket.status === 'Completed' ? 'bg-green-100 text-green-800' : ticket.status === 'In Repair' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {ticket.status === 'Completed' ? <CheckCircle className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />} {ticket.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border p-6 h-max">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center mb-4"><Wrench className="h-5 w-5 mr-2 text-primary-500" /> Service Center Stats</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-dark-border">
                            <span className="text-gray-600 dark:text-gray-400">Avg Repair Time</span>
                            <span className="font-bold text-gray-900 dark:text-white">3.2 Days</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-dark-border">
                            <span className="text-gray-600 dark:text-gray-400">Open Tickets</span>
                            <span className="font-bold text-red-600 dark:text-red-400">{tickets.filter(t => t.status !== 'Completed').length} active</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600 dark:text-gray-400">Warranty Validations</span>
                            <span className="font-bold text-green-600 dark:text-green-400">98% Success</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AfterSales;
