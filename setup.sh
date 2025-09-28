#!/bin/bash

echo "🚀 Setting up Ayurveda Diet Chatbot Application..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed. Please install Python 3.8+ and try again."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed. Please install Node.js 16+ and try again."
    exit 1
fi

echo "✅ Python and Node.js are installed"

# Setup Backend
echo "📦 Setting up backend dependencies..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r ../requirements.txt
echo "✅ Backend dependencies installed"

# Setup Frontend
echo "📦 Setting up frontend dependencies..."
cd ..
npm install
echo "✅ Frontend dependencies installed"

# Make scripts executable
chmod +x start_backend.sh start_frontend.sh

echo ""
echo "🎉 Setup complete! To start the application:"
echo ""
echo "1. Start the backend server:"
echo "   ./start_backend.sh"
echo ""
echo "2. In a new terminal, start the frontend:"
echo "   ./start_frontend.sh"
echo ""
echo "3. Open your browser and go to:"
echo "   http://localhost:3000"
echo ""
echo "Backend API will be available at:"
echo "   http://localhost:8000"
echo ""
echo "Happy coding! 🌿"
