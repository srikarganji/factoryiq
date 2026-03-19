import React, { useState } from 'react';
import { FileText, Download, Upload, Search } from 'lucide-react';

const Documents = () => {
    const [docs, setDocs] = useState([
        { id: 'DOC-01', title: 'Assembly Standard Operating Procedure', type: 'PDF', size: '2.4 MB', version: 'v1.4', date: '2026-03-10' },
        { id: 'DOC-02', title: 'Q3 Supplier Compliance Report', type: 'Word', size: '1.1 MB', version: 'v1.0', date: '2026-03-12' },
        { id: 'DOC-03', title: 'Motor X Schematic Diagrams', type: 'CAD / PDF', size: '14.5 MB', version: 'v2.1', date: '2026-03-15' },
        { id: 'DOC-04', title: 'ISO 9001 Audit Guidelines', type: 'PDF', size: '3.0 MB', version: 'v3.0', date: '2026-02-28' }
    ]);
    const [uploading, setUploading] = useState(false);

    const handleUploadSim = () => {
        setUploading(true);
        setTimeout(() => {
            setDocs([{ id: `DOC-0${docs.length + 1}`, title: 'New Uploaded Specification', type: 'PDF', size: '0.8 MB', version: 'v1.0', date: new Date().toISOString().split('T')[0] }, ...docs]);
            setUploading(false);
            alert("File upload successful.");
        }, 1500);
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Document Management</h1>
                <div className="flex space-x-3 w-full sm:w-auto">
                    <button onClick={handleUploadSim} disabled={uploading} className="w-full sm:w-auto bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center justify-center shadow-sm disabled:opacity-50">
                        <Upload className="h-4 w-4 mr-2" /> {uploading ? 'Uploading...' : 'Upload File'}
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden">
                <div className="p-4 border-b border-gray-200 dark:border-dark-border">
                    <div className="relative max-w-md w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search className="h-5 w-5 text-gray-400" /></div>
                        <input type="text" placeholder="Search documents..." className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-primary-500 text-sm" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
                        <thead className="bg-gray-50 dark:bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Format</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Version</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Modified</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-dark-card divide-y divide-gray-200 dark:divide-dark-border">
                            {docs.map(doc => (
                                <tr key={doc.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <FileText className="h-5 w-5 text-gray-400 mr-3" />
                                            <div>
                                                <div className="text-sm font-bold text-gray-900 dark:text-white">{doc.title}</div>
                                                <div className="text-xs text-gray-500">{doc.size}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">{doc.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400"><span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs font-mono">{doc.version}</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{doc.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <button className="text-primary-600 hover:text-primary-800 bg-primary-50 dark:bg-primary-900/40 p-2 rounded-lg transition-colors" title="Download">
                                            <Download className="h-4 w-4" />
                                        </button>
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

export default Documents;
