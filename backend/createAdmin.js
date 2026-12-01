const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const hashedPassword = await bcrypt.hash('Admin@123', 10);

        const admin = await User.create({
            name: 'Admin',
            phone: '9999999999',
            email: 'admin@trekvista.com',
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin created successfully!');
        console.log(admin.email);

        process.exit();
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

createAdmin();