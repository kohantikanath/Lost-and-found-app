import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User';

dotenv.config();

const listUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log('Connected to MongoDB');
    
    const users = await User.find({}, { name: 1, email: 1, _id: 1 });
    console.log('\n--- Registered Users ---');
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      users.forEach(u => console.log(`- ${u.name} (${u.email})`));
    }
    console.log('------------------------\n');
    
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
  }
};

listUsers();
