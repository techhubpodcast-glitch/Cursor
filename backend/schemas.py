from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class UserCreate(BaseModel):
    name: str
    email: str
    age: Optional[int] = None
    gender: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    age: Optional[int]
    gender: Optional[str]
    sleep_hours: Optional[int]
    stress_level: Optional[str]
    dietary_preferences: Optional[str]
    health_concerns: Optional[str]
    activity_level: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class DoshaQuizRequest(BaseModel):
    user_id: int
    answers: List[Dict[str, Any]]

class DoshaResultResponse(BaseModel):
    id: int
    primary_dosha: str
    secondary_dosha: Optional[str]
    scores: Dict[str, float]
    recommendations: Dict[str, Any]
    
    class Config:
        from_attributes = True

class LifestyleInput(BaseModel):
    sleep_hours: int
    stress_level: str
    dietary_preferences: str
    health_concerns: str
    activity_level: str

class DietPlanRequest(BaseModel):
    user_id: int
    duration_days: int = 15

class DietPlanResponse(BaseModel):
    id: int
    primary_dosha: str
    secondary_dosha: Optional[str]
    plan_data: Dict[str, Any]
    duration_days: int
    
    class Config:
        from_attributes = True
