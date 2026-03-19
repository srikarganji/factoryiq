const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const users = require('./data/users');
const User = require('./models/User');
const Project = require('./models/Project');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Project.deleteMany();

        const createdUsers = [];
        for (const user of users) {
            const newUser = await User.create(user);
            createdUsers.push(newUser);
        }

        const adminUser = createdUsers[0]._id;

        const sampleProjects = [
            {
                name: 'Alpha Drive NPI',
                description: 'New product introduction for Alpha Drive motor series.',
                status: 'Green',
                manager: adminUser,
                startDate: new Date(),
                milestones: [
                    { title: 'Design Finalized', status: 'Completed', dueDate: new Date() },
                    { title: 'Prototype Built', status: 'In Progress', dueDate: new Date(Date.now() + 86400000 * 7) }
                ]
            },
            {
                name: 'Beta Conveyor Update',
                description: 'Updating the Beta conveyor belt system.',
                status: 'Yellow',
                manager: createdUsers[1]._id,
                startDate: new Date(),
                milestones: [
                    { title: 'Requirements Gathered', status: 'Completed', dueDate: new Date() }
                ]
            }
        ];

        await Project.insertMany(sampleProjects);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
