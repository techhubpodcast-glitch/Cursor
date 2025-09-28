# Ayurveda Diet Chatbot

A comprehensive web application that provides personalized Ayurvedic diet recommendations based on your dosha constitution. Built with FastAPI backend and React frontend.

## Features

- **Interactive Dosha Quiz**: 10-question assessment to determine your Ayurvedic constitution
- **Personalized Recommendations**: Food inclusions/exclusions, lifestyle changes, and optimal meal times
- **15-Day Diet Plans**: Customized meal plans based on your dosha type
- **Conversational Chatbot**: AI-powered chat interface for health guidance
- **Responsive Design**: Mobile-friendly interface that works on all screen sizes
- **Lifestyle Integration**: Collects sleep, stress, dietary preferences, and health concerns

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: ORM for database operations
- **SQLite**: Lightweight database
- **Pydantic**: Data validation and serialization

### Frontend
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Framer Motion**: Smooth animations
- **Lucide React**: Beautiful icons

## Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the project directory:
```bash
cd /Users/manudwivedi/Desktop/Cursor
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Start the backend server:
```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

1. **Landing Page**: Learn about doshas and Ayurvedic principles
2. **Take Quiz**: Complete the 10-question dosha assessment
3. **View Results**: See your dosha constitution and recommendations
4. **Chat with Bot**: Get personalized health guidance
5. **Generate Diet Plan**: Create a 15-day personalized meal plan

## API Endpoints

- `GET /api/quiz/questions` - Get dosha quiz questions
- `POST /api/quiz/calculate` - Calculate dosha results
- `POST /api/lifestyle` - Update lifestyle information
- `POST /api/diet-plan` - Generate diet plan
- `GET /api/user/{user_id}/history` - Get user history

## Dosha Types

### Vata (Air & Space)
- **Characteristics**: Creative, energetic, quick-thinking
- **Diet**: Warm, cooked foods, root vegetables, nuts
- **Lifestyle**: Regular routine, gentle exercise, adequate sleep

### Pitta (Fire & Water)
- **Characteristics**: Intense, focused, determined
- **Diet**: Cooling foods, sweet fruits, leafy greens
- **Lifestyle**: Cool environments, stress management, regular meals

### Kapha (Earth & Water)
- **Characteristics**: Calm, patient, grounded
- **Diet**: Light, warm foods, spicy foods, bitter vegetables
- **Lifestyle**: Regular exercise, early rising, light meals

## Development

### Project Structure
```
├── backend/
│   ├── main.py          # FastAPI application
│   ├── database.py      # Database configuration
│   ├── models.py        # SQLAlchemy models
│   ├── schemas.py       # Pydantic schemas
│   └── services.py      # Business logic
├── src/
│   ├── components/      # React components
│   ├── context/         # React context
│   ├── services/        # API services
│   └── App.tsx          # Main app component
├── requirements.txt     # Python dependencies
├── package.json         # Node.js dependencies
└── README.md           # This file
```

### Adding New Features

1. **Backend**: Add new endpoints in `main.py`, models in `models.py`
2. **Frontend**: Create components in `src/components/`
3. **API Integration**: Update `src/services/api.ts`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
