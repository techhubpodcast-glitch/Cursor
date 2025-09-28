# Ayurveda Diet Chatbot - Setup Guide

## Prerequisites

Before running the application, you need to install the following:

### 1. Python 3.8+ (Already installed ✅)
Your system has Python 3.9.6 installed.

### 2. Node.js 16+ (Needs installation)
You need to install Node.js. Here are the options:

#### Option A: Install via Homebrew (Recommended)
```bash
# Install Homebrew (if not already installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

#### Option B: Download from Official Website
1. Go to https://nodejs.org/
2. Download the LTS version for macOS
3. Run the installer

#### Option C: Install via nvm (Node Version Manager)
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal or run:
source ~/.bashrc

# Install latest LTS Node.js
nvm install --lts
nvm use --lts
```

## Quick Start

### 1. Backend Setup
```bash
cd /Users/manudwivedi/Desktop/Cursor

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start backend server
cd backend
python main.py
```

The backend will be available at: http://localhost:8000

### 2. Frontend Setup (in a new terminal)
```bash
cd /Users/manudwivedi/Desktop/Cursor

# Install Node.js dependencies
npm install

# Start frontend development server
npm run dev
```

The frontend will be available at: http://localhost:3000

## Alternative: Use the Setup Script

If you have both Python and Node.js installed:

```bash
cd /Users/manudwivedi/Desktop/Cursor
chmod +x setup.sh
./setup.sh
```

## Manual Testing

### Test Backend
```bash
# Test if backend is running
curl http://localhost:8000/health

# Expected response: {"status": "healthy"}
```

### Test Frontend
1. Open browser
2. Go to http://localhost:3000
3. You should see the landing page

## Application Flow

1. **Landing Page** (`/`) - Learn about doshas and Ayurveda
2. **User Registration** (`/register`) - Create user profile
3. **Dosha Quiz** (`/quiz`) - Take 10-question assessment
4. **Results** (`/results`) - View dosha analysis and recommendations
5. **Chatbot** (`/chat`) - Interactive health guidance
6. **Diet Plan** (`/diet-plan`) - 15-day personalized meal plan

## Features

### Backend (FastAPI)
- ✅ User management
- ✅ Dosha quiz calculation
- ✅ Personalized recommendations
- ✅ Diet plan generation
- ✅ Lifestyle data collection
- ✅ SQLite database

### Frontend (React + TypeScript)
- ✅ Responsive design (mobile-friendly)
- ✅ Interactive dosha quiz
- ✅ Real-time chatbot
- ✅ Results visualization
- ✅ Diet plan display
- ✅ User registration

## Troubleshooting

### Backend Issues
- **Port 8000 already in use**: Change port in `backend/main.py`
- **Database errors**: Delete `ayurveda_chatbot.db` and restart
- **Import errors**: Make sure virtual environment is activated

### Frontend Issues
- **Port 3000 already in use**: Vite will automatically use next available port
- **Build errors**: Delete `node_modules` and run `npm install` again
- **API connection errors**: Ensure backend is running on port 8000

### Common Solutions
```bash
# Reset everything
rm -rf node_modules package-lock.json
rm -rf venv
rm backend/ayurveda_chatbot.db

# Start fresh
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
npm install
```

## Production Deployment

For production deployment, consider:

1. **Backend**: Use Gunicorn with Nginx
2. **Frontend**: Build with `npm run build` and serve with Nginx
3. **Database**: Use PostgreSQL instead of SQLite
4. **Environment**: Set up proper environment variables

## Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify both servers are running
4. Check the network connectivity between frontend and backend

The application is now ready to use! 🌿
