from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import uvicorn
from typing import List, Optional
import json

from database import get_db, engine, Base
from models import User, DoshaResult, DietPlan
from schemas import (
    UserCreate, UserResponse, DoshaQuizRequest, DoshaResultResponse,
    DietPlanRequest, DietPlanResponse, LifestyleInput
)

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Ayurveda Diet Chatbot API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Ayurveda Diet Chatbot API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/users", response_model=UserResponse)
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user"""
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    # Create new user
    db_user = User(
        name=user.name,
        email=user.email,
        age=user.age,
        gender=user.gender
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return UserResponse.from_orm(db_user)

@app.get("/api/quiz/questions")
def get_quiz_questions():
    """Get all dosha quiz questions"""
    return [
        {
            "id": 1,
            "category": "body_type",
            "question": "What best describes your body frame?",
            "options": [
                {"text": "Thin, light, and delicate", "dosha": "vata", "weight": 3},
                {"text": "Medium build, well-proportioned", "dosha": "pitta", "weight": 3},
                {"text": "Large, heavy, and solid", "dosha": "kapha", "weight": 3}
            ]
        },
        {
            "id": 2,
            "category": "body_type",
            "question": "How would you describe your skin?",
            "options": [
                {"text": "Dry, rough, and thin", "dosha": "vata", "weight": 2},
                {"text": "Smooth, warm, and prone to rashes", "dosha": "pitta", "weight": 2},
                {"text": "Oily, thick, and cool", "dosha": "kapha", "weight": 2}
            ]
        },
        {
            "id": 3,
            "category": "digestion",
            "question": "How is your appetite?",
            "options": [
                {"text": "Irregular, sometimes very hungry, sometimes not", "dosha": "vata", "weight": 2},
                {"text": "Strong, regular, and intense", "dosha": "pitta", "weight": 2},
                {"text": "Steady but not very strong", "dosha": "kapha", "weight": 2}
            ]
        },
        {
            "id": 4,
            "category": "digestion",
            "question": "How is your digestion?",
            "options": [
                {"text": "Irregular, sometimes constipated", "dosha": "vata", "weight": 3},
                {"text": "Good, but prone to heartburn", "dosha": "pitta", "weight": 3},
                {"text": "Slow but steady", "dosha": "kapha", "weight": 3}
            ]
        },
        {
            "id": 5,
            "category": "energy",
            "question": "What describes your energy pattern?",
            "options": [
                {"text": "Bursts of energy followed by fatigue", "dosha": "vata", "weight": 2},
                {"text": "Consistent, moderate energy", "dosha": "pitta", "weight": 2},
                {"text": "Steady, slow to start but long-lasting", "dosha": "kapha", "weight": 2}
            ]
        },
        {
            "id": 6,
            "category": "mood",
            "question": "How would you describe your temperament?",
            "options": [
                {"text": "Creative, enthusiastic, but anxious", "dosha": "vata", "weight": 2},
                {"text": "Intense, focused, and sometimes irritable", "dosha": "pitta", "weight": 2},
                {"text": "Calm, patient, but sometimes stubborn", "dosha": "kapha", "weight": 2}
            ]
        },
        {
            "id": 7,
            "category": "sleep",
            "question": "How is your sleep pattern?",
            "options": [
                {"text": "Light, easily disturbed", "dosha": "vata", "weight": 2},
                {"text": "Moderate, but wake up hot", "dosha": "pitta", "weight": 2},
                {"text": "Deep, heavy, and long", "dosha": "kapha", "weight": 2}
            ]
        },
        {
            "id": 8,
            "category": "weather",
            "question": "What weather do you prefer?",
            "options": [
                {"text": "Warm, humid weather", "dosha": "vata", "weight": 1},
                {"text": "Cool, dry weather", "dosha": "pitta", "weight": 1},
                {"text": "Warm, dry weather", "dosha": "kapha", "weight": 1}
            ]
        },
        {
            "id": 9,
            "category": "exercise",
            "question": "What type of exercise do you prefer?",
            "options": [
                {"text": "Quick, varied activities", "dosha": "vata", "weight": 1},
                {"text": "Intense, competitive sports", "dosha": "pitta", "weight": 1},
                {"text": "Steady, endurance activities", "dosha": "kapha", "weight": 1}
            ]
        },
        {
            "id": 10,
            "category": "mind",
            "question": "How do you learn best?",
            "options": [
                {"text": "Through experience and doing", "dosha": "vata", "weight": 1},
                {"text": "Through analysis and logic", "dosha": "pitta", "weight": 1},
                {"text": "Through repetition and routine", "dosha": "kapha", "weight": 1}
            ]
        }
    ]

def calculate_doshas(answers):
    """Calculate dosha scores from quiz answers"""
    scores = {"vata": 0, "pitta": 0, "kapha": 0}
    
    for answer in answers:
        question_id = answer.get("question_id")
        selected_option = answer.get("selected_option")
        
        # Find the question and selected option
        questions = get_quiz_questions()
        question = next((q for q in questions if q["id"] == question_id), None)
        if not question:
            continue
            
        option = next((opt for opt in question["options"] if opt["text"] == selected_option), None)
        if not option:
            continue
            
        # Add weighted score
        dosha = option["dosha"]
        weight = option["weight"]
        scores[dosha] += weight
    
    # Calculate percentages
    total_score = sum(scores.values())
    if total_score > 0:
        scores = {dosha: (score / total_score) * 100 for dosha, score in scores.items()}
    
    # Determine primary and secondary doshas
    sorted_doshas = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    primary_dosha = sorted_doshas[0][0]
    secondary_dosha = sorted_doshas[1][0] if len(sorted_doshas) > 1 and sorted_doshas[1][1] > 0 else None
    
    return {
        "primary_dosha": primary_dosha,
        "secondary_dosha": secondary_dosha,
        "scores": scores
    }

def generate_recommendations(primary_dosha, secondary_dosha=None):
    """Generate personalized recommendations based on dosha type"""
    
    recommendations = {
        "vata": {
            "foods_to_include": [
                "Warm, cooked foods", "Root vegetables", "Sweet fruits",
                "Nuts and seeds", "Dairy products", "Warm spices like ginger, cinnamon",
                "Rice, oats, quinoa", "Ghee and healthy oils"
            ],
            "foods_to_avoid": [
                "Cold, raw foods", "Dry foods", "Excessive caffeine",
                "Carbonated drinks", "Frozen foods", "Leftover foods"
            ],
            "lifestyle_changes": [
                "Maintain regular meal times", "Eat in a calm environment",
                "Practice gentle yoga", "Get adequate sleep (7-8 hours)",
                "Stay warm and avoid cold drafts", "Practice meditation"
            ],
            "best_times_to_eat": {
                "breakfast": "7:00-9:00 AM",
                "lunch": "12:00-1:00 PM",
                "dinner": "6:00-7:00 PM"
            }
        },
        "pitta": {
            "foods_to_include": [
                "Cooling foods", "Sweet fruits", "Leafy greens",
                "Coconut", "Mint, coriander", "Cucumber, melons",
                "Dairy products", "Sweet grains"
            ],
            "foods_to_avoid": [
                "Spicy foods", "Sour foods", "Excessive salt",
                "Fried foods", "Alcohol", "Hot beverages",
                "Red meat", "Processed foods"
            ],
            "lifestyle_changes": [
                "Eat in cool environments", "Avoid eating when angry",
                "Practice cooling breathing exercises", "Take breaks during work",
                "Avoid excessive sun exposure", "Practice gratitude"
            ],
            "best_times_to_eat": {
                "breakfast": "7:00-8:00 AM",
                "lunch": "12:00-1:00 PM",
                "dinner": "6:00-7:00 PM"
            }
        },
        "kapha": {
            "foods_to_include": [
                "Light, warm foods", "Spicy foods", "Bitter vegetables",
                "Legumes", "Honey", "Light fruits",
                "Warm spices", "Light grains"
            ],
            "foods_to_avoid": [
                "Heavy, oily foods", "Dairy products", "Sweet foods",
                "Cold foods", "Excessive salt", "Fried foods",
                "Processed foods", "Red meat"
            ],
            "lifestyle_changes": [
                "Eat light meals", "Exercise regularly", "Wake up early",
                "Avoid daytime naps", "Stay active", "Practice vigorous yoga"
            ],
            "best_times_to_eat": {
                "breakfast": "6:00-7:00 AM",
                "lunch": "12:00-1:00 PM",
                "dinner": "5:00-6:00 PM"
            }
        }
    }
    
    primary_rec = recommendations[primary_dosha]
    result = {
        "primary_dosha": primary_dosha,
        "secondary_dosha": secondary_dosha,
        "foods_to_include": primary_rec["foods_to_include"],
        "foods_to_avoid": primary_rec["foods_to_avoid"],
        "lifestyle_changes": primary_rec["lifestyle_changes"],
        "best_times_to_eat": primary_rec["best_times_to_eat"]
    }
    
    # Add secondary dosha considerations if present
    if secondary_dosha and secondary_dosha != primary_dosha:
        secondary_rec = recommendations[secondary_dosha]
        result["secondary_considerations"] = {
            "foods_to_include": secondary_rec["foods_to_include"][:3],  # Top 3
            "foods_to_avoid": secondary_rec["foods_to_avoid"][:3],  # Top 3
            "lifestyle_changes": secondary_rec["lifestyle_changes"][:2]  # Top 2
        }
    
    return result

@app.post("/api/quiz/calculate", response_model=DoshaResultResponse)
async def calculate_dosha_result(
    quiz_data: DoshaQuizRequest,
    db: Session = Depends(get_db)
):
    """Calculate dosha results from quiz answers"""
    try:
        result = calculate_doshas(quiz_data.answers)
        
        # Save to database
        dosha_result = DoshaResult(
            user_id=quiz_data.user_id,
            primary_dosha=result["primary_dosha"],
            secondary_dosha=result["secondary_dosha"],
            vata_score=result["scores"]["vata"],
            pitta_score=result["scores"]["pitta"],
            kapha_score=result["scores"]["kapha"],
            quiz_answers=json.dumps(quiz_data.answers)
        )
        db.add(dosha_result)
        db.commit()
        db.refresh(dosha_result)
        
        return DoshaResultResponse(
            id=dosha_result.id,
            primary_dosha=result["primary_dosha"],
            secondary_dosha=result["secondary_dosha"],
            scores=result["scores"],
            recommendations=generate_recommendations(result["primary_dosha"], result["secondary_dosha"])
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/lifestyle", response_model=UserResponse)
async def update_lifestyle(
    user_id: int,
    lifestyle: LifestyleInput,
    db: Session = Depends(get_db)
):
    """Update user lifestyle information"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.sleep_hours = lifestyle.sleep_hours
    user.stress_level = lifestyle.stress_level
    user.dietary_preferences = lifestyle.dietary_preferences
    user.health_concerns = lifestyle.health_concerns
    user.activity_level = lifestyle.activity_level
    
    db.commit()
    db.refresh(user)
    
    return UserResponse.from_orm(user)

@app.post("/api/diet-plan", response_model=DietPlanResponse)
async def generate_user_diet_plan(
    diet_request: DietPlanRequest,
    db: Session = Depends(get_db)
):
    """Generate personalized diet plan"""
    try:
        # Get user's dosha results
        dosha_result = db.query(DoshaResult).filter(
            DoshaResult.user_id == diet_request.user_id
        ).first()
        
        if not dosha_result:
            raise HTTPException(status_code=404, detail="Dosha results not found")
        
        # Generate diet plan
        diet_plan_data = {
            "primary_dosha": dosha_result.primary_dosha,
            "secondary_dosha": dosha_result.secondary_dosha,
            "duration_days": diet_request.duration_days,
            "daily_plans": [
                {
                    "day": i,
                    "breakfast": f"Day {i} breakfast for {dosha_result.primary_dosha}",
                    "lunch": f"Day {i} lunch for {dosha_result.primary_dosha}",
                    "dinner": f"Day {i} dinner for {dosha_result.primary_dosha}",
                    "snacks": f"Day {i} snacks for {dosha_result.primary_dosha}",
                    "notes": f"Day {i} - Focus on {dosha_result.primary_dosha} balancing foods"
                }
                for i in range(1, diet_request.duration_days + 1)
            ],
            "general_guidelines": {
                "meal_timing": "Eat at regular intervals",
                "portion_size": "Moderate portions, not too heavy",
                "cooking_method": "Prefer warm, cooked foods",
                "hydration": "Drink warm water throughout the day",
                "exercise": "Light to moderate exercise daily"
            }
        }
        
        # Save diet plan
        diet_plan = DietPlan(
            user_id=diet_request.user_id,
            primary_dosha=dosha_result.primary_dosha,
            secondary_dosha=dosha_result.secondary_dosha,
            plan_data=json.dumps(diet_plan_data),
            duration_days=diet_request.duration_days
        )
        db.add(diet_plan)
        db.commit()
        db.refresh(diet_plan)
        
        return DietPlanResponse(
            id=diet_plan.id,
            primary_dosha=dosha_result.primary_dosha,
            secondary_dosha=dosha_result.secondary_dosha,
            plan_data=diet_plan_data,
            duration_days=diet_request.duration_days
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/user/{user_id}/history")
async def get_user_history(user_id: int, db: Session = Depends(get_db)):
    """Get user's dosha results and diet plans"""
    dosha_results = db.query(DoshaResult).filter(DoshaResult.user_id == user_id).all()
    diet_plans = db.query(DietPlan).filter(DietPlan.user_id == user_id).all()
    
    return {
        "dosha_results": [DoshaResultResponse.from_orm(result) for result in dosha_results],
        "diet_plans": [DietPlanResponse.from_orm(plan) for plan in diet_plans]
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
