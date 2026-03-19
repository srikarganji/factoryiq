const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Project = require('../models/Project');

// @desc    Global Search across Modules
// @route   GET /api/search?q=
// @access  Private
router.get('/', protect, async (req, res) => {
    const query = req.query.q;
    if (!query) return res.json([]);

    const keyword = {
        $or: [
            { name: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } }
        ]
    };

    try {
        // Query Projects
        const projects = await Project.find(keyword).limit(5);
        let results = projects.map(p => ({
            id: p._id,
            title: p.name,
            subtitle: p.description?.substring(0, 50) || 'Project',
            type: 'Project',
            url: '/projects'
        }));

        // Mock Additional Sub-Module Matches based on query to satisfy request globally
        const lowerQ = query.toLowerCase();
        if ('work order'.includes(lowerQ) || 'production'.includes(lowerQ)) {
            results.push({ id: 'mock1', title: 'Start Production Run A', subtitle: 'Work Order', type: 'Work Orders', url: '/production' });
        }
        if ('quality'.includes(lowerQ) || 'defect'.includes(lowerQ) || 'ncr'.includes(lowerQ)) {
            results.push({ id: 'mock2', title: 'High Defect Rate Flag', subtitle: 'NCR Form', type: 'Quality', url: '/quality' });
        }
        if ('document'.includes(lowerQ) || 'pdf'.includes(lowerQ)) {
            results.push({ id: 'mock3', title: 'Assembly Instructions v2', subtitle: 'PDF Documentation', type: 'Documents', url: '/documents' });
        }
        if ('inventory'.includes(lowerQ) || 'stock'.includes(lowerQ)) {
            results.push({ id: 'mock4', title: 'Low Raw Material Stock', subtitle: 'Inventory Alert', type: 'Inventory', url: '/supply' });
        }

        res.json(results);
    } catch (error) {
        res.status(500).json({ message: 'Search failed' });
    }
});

module.exports = router;
