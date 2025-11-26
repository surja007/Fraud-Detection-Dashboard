#!/bin/bash

echo "🛡️  Fraud Detection Dashboard - Quick Start"
echo "=========================================="
echo ""

# Check if node is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo ""
fi

echo "🚀 Starting development server..."
echo ""
echo "   Frontend will be available at: http://localhost:5173"
echo "   Press Ctrl+C to stop"
echo ""
echo "   Demo Login:"
echo "   - Email: any@email.com"
echo "   - Password: any password"
echo ""

npm run dev
