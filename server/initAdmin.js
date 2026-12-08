import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import readline from 'readline';
import { User } from './models/User.js';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function initAdmin() {
  console.log('=== Priyanshu Editor Admin Account Initializer ===\n');

  const username = (await question('Enter Admin Username (default: admin): ')) || 'admin';
  const password = await question('Enter Admin Password (min 8 chars): ');

  if (!password || password.length < 8) {
    console.error('Error: Password must be at least 8 characters long.');
    rl.close();
    process.exit(1);
  }

  console.log('\nGenerating secure bcrypt salt & hash (12 rounds)...');
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  console.log('\n=== Generated Admin Credentials ===');
  console.log(`Username: ${username.trim().toLowerCase()}`);
  console.log(`Password Hash: ${passwordHash}\n`);

  console.log('You can save this in your .env as:');
  console.log(`ADMIN_USERNAME=${username.trim().toLowerCase()}`);
  console.log(`ADMIN_PASSWORD_HASH=${passwordHash}\n`);

  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      console.log('Connecting to MongoDB Atlas to save/update admin user record...');
      await mongoose.connect(uri);
      
      const existing = await User.findOne({ username: username.trim().toLowerCase() });
      if (existing) {
        existing.passwordHash = passwordHash;
        await existing.save();
        console.log(`Updated existing user "${username}" in MongoDB.`);
      } else {
        await User.create({
          username: username.trim().toLowerCase(),
          passwordHash,
          role: 'admin',
        });
        console.log(`Created new admin user "${username}" in MongoDB.`);
      }
      await mongoose.disconnect();
    } catch (err) {
      console.warn('Could not connect to MongoDB directly; environment variables will serve as fallback.');
    }
  } else {
    console.log('Tip: Set MONGODB_URI in your .env if you want to store the user directly in MongoDB Atlas.');
  }

  rl.close();
  console.log('\nInitialization complete!');
}

initAdmin().catch((err) => {
  console.error('Error:', err);
  rl.close();
  process.exit(1);
});
