from sqlalchemy import Column, Integer, String, Float, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True)
    age = Column(Integer)
    gender = Column(String(10))
    
    # Lifestyle information
    sleep_hours = Column(Integer)
    stress_level = Column(String(20))  # low, medium, high
    dietary_preferences = Column(String(100))  # vegetarian, vegan, non-vegetarian
    health_concerns = Column(Text)  # JSON string of health issues
    activity_level = Column(String(20))  # sedentary, moderate, active
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    dosha_results = relationship("DoshaResult", back_populates="user")
    diet_plans = relationship("DietPlan", back_populates="user")

class DoshaResult(Base):
    __tablename__ = "dosha_results"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    primary_dosha = Column(String(20), nullable=False)
    secondary_dosha = Column(String(20))
    vata_score = Column(Float, nullable=False)
    pitta_score = Column(Float, nullable=False)
    kapha_score = Column(Float, nullable=False)
    quiz_answers = Column(Text)  # JSON string of quiz answers
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="dosha_results")

class DietPlan(Base):
    __tablename__ = "diet_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    primary_dosha = Column(String(20), nullable=False)
    secondary_dosha = Column(String(20))
    plan_data = Column(Text)  # JSON string of diet plan
    duration_days = Column(Integer, default=15)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="diet_plans")
