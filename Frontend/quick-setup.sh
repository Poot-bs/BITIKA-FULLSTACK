#!/bin/bash

# Bitika Quick Setup Script
echo "🚀 Setting up Bitika Authentication System..."

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "❌ .env.local file not found!"
    echo "📝 Creating .env.local from template..."
    cp bitika-env-config.txt .env.local
    echo "✅ .env.local created!"
    echo "🔧 Please edit .env.local and add your DATABASE_URL"
    echo "📄 Example: DATABASE_URL=\"postgresql://user:pass@host:5432/dbname\""
    echo ""
    read -p "Press Enter after updating .env.local..."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Push database schema
echo "🗄️ Setting up database..."
npx prisma db push

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎉 Your Bitika authentication system is ready!"
echo ""
echo "📋 Next steps:"
echo "1. Run: npm run dev"
echo "2. Visit: http://localhost:3000/signup"
echo "3. Test the registration form"
echo "4. View your data: npx prisma studio"
echo ""
echo "🔗 Useful commands:"
echo "- Start development: npm run dev"
echo "- View database: npx prisma studio"
echo "- Reset database: npx prisma db push --force-reset"

