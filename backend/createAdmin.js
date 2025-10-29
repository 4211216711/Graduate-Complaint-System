import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcryptjs from 'bcryptjs';
import User from './models/UserModel.js'

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB is connected');
    } catch (error) {
        console.error('MongoDB connection failed', error);
        process.exit(1)
    }
};

const createAdminUser = async () => {
    try {
        const email = 'emmanuel@gctu.com'; // Change as needed
        const password = '62106254'; // Change as needed
        const hashedPassword = await bcryptjs.hash(password, 10);

        const adminUser = new User({
            indexNumber: '0001', // CHANGE as needed
            email,
            password: hashedPassword,
            isAdmin: true,
        });

        await adminUser.save();
        console.log('Admin user created successfully');
    } catch (error) {
        console.error('Error creating admin user', error);
    }
};

const run = async () => {
    await connectDB();
    await createAdminUser();
    mongoose.connection.close();
};

run();
