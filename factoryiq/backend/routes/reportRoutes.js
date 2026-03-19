const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Project = require('../models/Project');

// @desc    Export active metrics to CSV
// @route   GET /api/reports/export
// @access  Private
router.get('/export', protect, async (req, res) => {
    try {
        // Enforce basic Customer boundaries even in exports
        let query = {};
        if (req.user.role === 'Customer') {
            query.customer = req.user._id;
        }

        const projects = await Project.find(query)
            .populate('manager', 'name')
            .populate('customer', 'name');

        let csv = 'Project ID,Project Name,Description,Status,Manager,Customer,Start Date\n';

        projects.forEach(p => {
            const row = [
                p._id,
                `"${(p.name || '').replace(/"/g, '""')}"`,
                `"${(p.description || '').replace(/"/g, '""')}"`,
                p.status,
                `"${p.manager?.name || 'Unassigned'}"`,
                `"${p.customer?.name || 'None'}"`,
                p.startDate ? new Date(p.startDate).toISOString().split('T')[0] : 'N/A'
            ];
            csv += row.join(',') + '\n';
        });

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="factoryiq_report.csv"');
        res.status(200).send(csv);
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ message: 'Failed to generate report' });
    }
});

module.exports = router;
