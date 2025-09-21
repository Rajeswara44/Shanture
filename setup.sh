#!/bin/bash

echo "🚀 Sales Analytics Dashboard Setup Script"
echo "========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version 16 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) is installed"

# Check if MongoDB is running (basic check)
if ! pgrep mongod > /dev/null; then
    echo "⚠️  MongoDB doesn't appear to be running locally."
    echo "   Please ensure MongoDB is installed and running, or use MongoDB Atlas."
    echo "   You can skip this check if using MongoDB Atlas."
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo "📦 Installing backend dependencies..."
cd backend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo "✅ Backend dependencies installed"

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo "✅ Frontend dependencies installed"

echo "🗄️  Setting up environment configuration..."
cd ../backend

if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file from template"
else
    echo "ℹ️  .env file already exists"
fi

echo "🌱 Seeding database with sample data..."
npm run seed

if [ $? -ne 0 ]; then
    echo "❌ Failed to seed database"
    echo "   This might be due to MongoDB not running or connection issues."
    echo "   Please ensure MongoDB is running and try again."
    exit 1
fi

echo "✅ Database seeded successfully"

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next Steps:"
echo "1. Start the backend server:"
echo "   cd backend && npm run dev"
echo ""
echo "2. Start the frontend (in a new terminal):"
echo "   cd frontend && npm start"
echo ""
echo "3. Open your browser and navigate to:"
echo "   http://localhost:3000"
echo ""
echo "📊 The dashboard will be available with sample data!"
echo ""
echo "🔧 Configuration:"
echo "- Backend API: http://localhost:5000"
echo "- Frontend App: http://localhost:3000"
echo "- Health Check: http://localhost:5000/api/health"
echo ""
echo "📖 For more information, see README.md"
echo ""
echo "Happy analyzing! 📈"
