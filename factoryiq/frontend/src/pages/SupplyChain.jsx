import React from 'react';
import { Truck, Package, AlertTriangle } from 'lucide-react';

const SupplyChain = () => {
    const inventory = [
        { item: 'Steel Sheets (mm)', stock: 5400, minStock: 2000, supplier: 'Global Metals Inc.', status: 'Optimal' },
        { item: 'Circuit Boards (v2)', stock: 150, minStock: 300, supplier: 'ElectroCore', status: 'Low Stock' },
        { item: 'Fasteners & Screws', stock: 12000, minStock: 5000, supplier: 'FastFix Logistics', status: 'Optimal' }
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Supply Chain & Inventory</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center"><Package className="h-5 w-5 mr-2 text-primary-500" /> Live Inventory Levels</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="text-left text-gray-500 dark:text-gray-400 border-b dark:border-dark-border">
                                    <th className="pb-2 font-medium">Material</th>
                                    <th className="pb-2 font-medium">Stock Level</th>
                                    <th className="pb-2 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inventory.map((item, i) => (
                                    <tr key={i} className="border-b dark:border-dark-border border-gray-50">
                                        <td className="py-3 text-gray-900 dark:text-white font-medium">{item.item}</td>
                                        <td className="py-3 text-gray-600 dark:text-gray-300">{item.stock.toLocaleString()}</td>
                                        <td className="py-3">
                                            {item.status === 'Low Stock' ?
                                                <span className="inline-flex items-center text-red-600 dark:text-red-400 text-xs font-semibold px-2 py-1 bg-red-50 dark:bg-red-900/30 rounded-full"><AlertTriangle className="h-3 w-3 mr-1" /> Low</span>
                                                : <span className="text-green-600 dark:text-green-400 text-xs font-semibold px-2 py-1 bg-green-50 dark:bg-green-900/30 rounded-full">Optimal</span>
                                            }
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-100 dark:border-dark-border">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center mb-4"><Truck className="h-5 w-5 mr-2 text-primary-500" /> Active Shipments</h3>
                    <div className="space-y-4">
                        <div className="p-4 border border-gray-100 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800/50">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-900 dark:text-white">SHP-99021</span>
                                <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">In Transit</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Expected: Tomorrow, 10:00 AM</p>
                            <p className="text-xs text-gray-400 mt-2">Carrier: FedEx Freight | Origin: Chicago, IL</p>
                        </div>
                        <div className="p-4 border border-gray-100 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800/50">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-900 dark:text-white">SHP-99044</span>
                                <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">Delivered</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Arrived: Today, 08:15 AM</p>
                            <p className="text-xs text-gray-400 mt-2">Carrier: UPS Suply | Origin: Shenzhen, CN</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupplyChain;
