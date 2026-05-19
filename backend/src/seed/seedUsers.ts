import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import path from 'path';
import User from '../models/User';
import connectDB from '../config/db';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const seedUsers = async () => {
  try {
    await connectDB();

    console.log('Clearing existing users...');
    await User.deleteMany();

    console.log('Hashing passwords...');
    const adminPasswordHash = await bcrypt.hash('Admin@123', 10);
    const salesPasswordHash = await bcrypt.hash('Sales@123', 10);

    const users = [
      {
        name: 'Demo Admin',
        email: 'admin@test.com',
        password: adminPasswordHash,
        role: 'Admin',
      },
      {
        name: 'Demo Sales',
        email: 'sales@test.com',
        password: salesPasswordHash,
        role: 'Sales User',
      },
    ];

    console.log('Seeding users...');
    await User.insertMany(users);

    console.log('Database successfully seeded!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedUsers();
