#!/usr/bin/env node

/**
 * Bitika Database Setup Script
 * This script helps you set up the database for Bitika authentication
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Bitika Database...\n');

// Check if .env.local exists
const envPath = path.join(__dirname, '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env.local file not found!');
  console.log('📝 Please create .env.local file with your database configuration.');
  console.log('📄 Copy the content from bitika-env-config.txt to .env.local');
  console.log('🔧 Then update the DATABASE_URL with your actual database connection string.\n');
  process.exit(1);
}

// Check if DATABASE_URL is set
require('dotenv').config({ path: envPath });
if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('username:password')) {
  console.log('❌ DATABASE_URL not configured properly!');
  console.log('🔧 Please update your .env.local file with the correct DATABASE_URL');
  console.log('📄 Example: DATABASE_URL="postgresql://user:pass@host:5432/dbname"\n');
  process.exit(1);
}

try {
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });

  console.log('\n🔧 Generating Prisma client...');
  execSync('npx prisma generate', { stdio: 'inherit' });

  console.log('\n🗄️ Pushing database schema...');
  execSync('npx prisma db push', { stdio: 'inherit' });

  console.log('\n✅ Database setup complete!');
  console.log('\n🎉 Your Bitika authentication system is ready!');
  console.log('\n📋 Next steps:');
  console.log('1. Run: npm run dev');
  console.log('2. Visit: http://localhost:3000/signup');
  console.log('3. Test the registration form');
  console.log('4. View your data: npx prisma studio');
  console.log('\n🔗 Useful commands:');
  console.log('- View database: npx prisma studio');
  console.log('- Reset database: npx prisma db push --force-reset');
  console.log('- Generate client: npx prisma generate');

} catch (error) {
  console.log('\n❌ Setup failed!');
  console.log('Error:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('1. Check your DATABASE_URL in .env.local');
  console.log('2. Make sure your database is accessible');
  console.log('3. Try running: npx prisma generate');
  console.log('4. Then: npx prisma db push');
}

