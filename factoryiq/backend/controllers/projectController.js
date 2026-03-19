const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'Customer') {
            query.customer = req.user._id;
        }
        const projects = await Project.find(query)
            .populate('manager', 'name email')
            .populate('customer', 'name');

        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching projects' });
    }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res) => {
    const { name, description, status, startDate, endDate, manager, customer } = req.body;

    const project = new Project({
        name,
        description,
        status,
        startDate,
        endDate,
        manager,
        customer
    });

    const createdProject = await project.save();
    const populatedProject = await Project.findById(createdProject._id)
        .populate('manager', 'name')
        .populate('customer', 'name');

    res.status(201).json(populatedProject);
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (project) {
        project.name = req.body.name || project.name;
        project.status = req.body.status || project.status;
        project.description = req.body.description || project.description;

        // Optional Manager/Customer updates
        if (req.body.manager !== undefined) project.manager = req.body.manager;
        if (req.body.customer !== undefined) project.customer = req.body.customer;
        if (req.body.startDate) project.startDate = req.body.startDate;
        if (req.body.endDate) project.endDate = req.body.endDate;

        const updatedProject = await project.save();

        const populated = await Project.findById(updatedProject._id)
            .populate('manager', 'name')
            .populate('customer', 'name');

        res.json(populated);
    } else {
        res.status(404).json({ message: 'Project not found' });
    }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (project) {
        await Project.deleteOne({ _id: project._id });
        res.json({ message: 'Project removed' });
    } else {
        res.status(404).json({ message: 'Project not found' });
    }
};

module.exports = { getProjects, createProject, updateProject, deleteProject };
