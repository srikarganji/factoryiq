import React, { useState } from 'react';
import { Plus, Search, Filter, Play, CheckCircle } from 'lucide-react';

const Production = () => {
    const [orders, setOrders] = useState([
        { id: 'WO-1001', product: 'Heavy Assembly A', quantity: 500, status: 'In Progress', line: 'Line 1', startDate: '2026-03-10' },
        { id: 'WO-1002', product: 'Circuit Board B', quantity: 200, status: 'Completed', line: 'Line 2', startDate: '2026-03-12' },
        { id: 'WO-1003', product: 'Chassis Sub-Assembly', quantity: 1500, status: 'Pending', line: 'Line 1', startDate: '2026-03-20' }
    ]);
    const [showForm, setShowForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');

    const [formData, setFormData] = useState({ product: '', quantity: '', line: 'Line 1' });

    const handleCreate = (e) => {
        e.preventDefault();
        const newOrder = {
            id: `WO-${1000 + orders.length + 1}`,
            product: formData.product,
            quantity: formData.quantity,
            status: 'Pending',
            line: formData.line,
            startDate: new Date().toISOString().split('T')[0]
        };
        setOrders([newOrder, ...orders]);
        setShowForm(false);
        setFormData({ product: '', quantity: '', line: 'Line 1' });
    };

    const toggleStatus = (id) => {
        setOrders(orders.map(o => {
            if (o.id === id) {
                return { ...o, status: o.status === 'Pending' ? 'In Progress' : o.status === 'In Progress' ? 'Completed' : 'Pending' };
            }
            return o;
        }));
    };

    const filteredOrders = filterStatus === 'All' ? orders : orders.filter(o => o.status === filterStatus);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Production & Work Orders</h1>
                <button onClick={() => setShowForm(!showForm)} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center shadow-sm">
                    <Plus className="h-4 w-4 mr-2" /> New Work Order
                </button>
            </div>

            {showForm && (
                <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-gray-100 dark:border-dark-border animate-in slide-in-from-top-4 duration-300">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Create Work Order</h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Name</label>
                            <input type="text" value={formData.product} onChange={e => setFormData({ ...formData, product: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Quantity</label>
                            <input type="number" min="1" value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} className="block w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white" required />
                        </div>
                        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Save Order</button>
                    </form>
                </div>
            )}

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                <div className="p-4 border-b border-gray-200 dark:border-dark-border flex flex-col sm:flex-row justify-between gap-4">
                    <div className="relative max-w-md w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search className="h-5 w-5 text-gray-400" /></div>
                        <input type="text" placeholder="Search orders..." className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-white" />
                    </div>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-white">
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Line</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border">
                            {filteredOrders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">{order.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{order.product} <span className="text-xs text-gray-500 ml-1">(Qty: {order.quantity})</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{order.line}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${order.status === 'Completed' ? 'bg-green-100 text-green-800' : order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        {order.status !== 'Completed' && (
                                            <button onClick={() => toggleStatus(order.id)} className="text-primary-600 hover:text-primary-800 bg-primary-50 dark:bg-primary-900/40 px-3 py-1 rounded-lg text-sm font-medium transition-colors">
                                                {order.status === 'Pending' ? 'Start' : 'Complete'}
                                            </button>
                                        )}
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

export default Production;
