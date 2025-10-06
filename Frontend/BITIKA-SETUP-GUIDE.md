# 🚀 Bitika Authentication Setup Guide

## Quick Start (5 Minutes)

### Step 1: Create Database
1. Go to [Neon.tech](https://neon.tech) (free PostgreSQL database)
2. Sign up and create a new project called "bitika-database"
3. Copy the connection string (looks like: `postgresql://username:password@hostname:5432/database`)

### Step 2: Environment Setup
1. Copy the content from `bitika-env-config.txt` to a new file called `.env.local`
2. Replace `DATABASE_URL` with your actual database connection string
3. Generate a secret key: `openssl rand -base64 32` (or use any random string)

### Step 3: Install and Setup
```bash
# Navigate to Frontend folder
cd Frontend

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Start development server
npm run dev
```

### Step 4: Test Your Setup
1. Visit: `http://localhost:3000/signup`
2. Fill out the form with your information
3. Check your database: `npx prisma studio`

## What's Included

### ✅ Enhanced Signup Form
- Personal Information (Name, Email)
- Business Information (Company, Phone)
- Project Requirements (Type, Budget, Timeline)
- Security (Password)

### ✅ Database Schema
- User table with Bitika-specific fields
- Session management
- Social authentication support

### ✅ Security Features
- Password encryption with bcrypt
- JWT token authentication
- Session management
- Email verification support

## Database Tables Created

### User Table
```sql
- id (unique identifier)
- name (user's full name)
- email (user's email - unique)
- password (encrypted password)
- company (user's company name)
- phone (user's phone number)
- role (client, admin, developer)
- projectType (web-development, mobile-app, etc.)
- budget (small, medium, large)
- timeline (urgent, normal, flexible)
- createdAt (when account was created)
- updatedAt (when account was last updated)
```

### Session Table
```sql
- id (session identifier)
- sessionToken (unique session token)
- userId (links to user)
- expires (when session expires)
```

## Optional: Social Media Login

### Google Login Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project called "Bitika"
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Add credentials to `.env.local`

### GitHub Login Setup
1. Go to [GitHub Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Application name: "Bitika"
4. Homepage URL: `http://localhost:3000`
5. Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
6. Add credentials to `.env.local`

## View Your Data

### Using Prisma Studio (Visual Interface)
```bash
npx prisma studio
```
This opens a web interface where you can see all your users and their information.

### Using Database Query
```bash
# Connect to your database and run:
SELECT * FROM "User";
```

## Troubleshooting

### Common Issues:
1. **Database Connection Error**: Check your DATABASE_URL in `.env.local`
2. **Prisma Error**: Run `npx prisma generate` and `npx prisma db push`
3. **Port Already in Use**: Change the port in your `.env.local` or kill the process using port 3000

### Getting Help:
- Check the console for error messages
- Make sure all environment variables are set correctly
- Verify your database connection string

## Next Steps

1. **Customize the form** - Add more fields specific to your business
2. **Set up email notifications** - Configure SMTP settings
3. **Add user dashboard** - Create pages for logged-in users
4. **Implement user roles** - Add admin/developer/client permissions

## Files Created/Modified

- ✅ `bitika-env-config.txt` - Environment configuration template
- ✅ `Frontend/src/components/Auth/SignUp/index.tsx` - Enhanced signup form
- ✅ `Frontend/src/app/api/register/route.ts` - Updated registration API
- ✅ `Frontend/prisma/schema.prisma` - Updated database schema
- ✅ `Frontend/src/components/Auth/SignUp/BitikaSignUp.tsx` - Alternative signup component

Your Bitika authentication system is now ready! 🎉

