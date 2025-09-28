import json
from typing import Dict, List, Any

# Dosha Quiz Questions
QUIZ_QUESTIONS = [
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

def get_quiz_questions():
    """Return quiz questions for the frontend"""
    return QUIZ_QUESTIONS

def calculate_doshas(answers: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Calculate dosha scores from quiz answers"""
    scores = {"vata": 0, "pitta": 0, "kapha": 0}
    
    for answer in answers:
        question_id = answer.get("question_id")
        selected_option = answer.get("selected_option")
        
        # Find the question and selected option
        question = next((q for q in QUIZ_QUESTIONS if q["id"] == question_id), None)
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

def generate_recommendations(primary_dosha: str, secondary_dosha: str = None) -> Dict[str, Any]:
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

def generate_diet_plan(primary_dosha: str, secondary_dosha: str = None, lifestyle_info: Dict = None) -> Dict[str, Any]:
    """Generate a 15-day diet plan based on dosha type and lifestyle"""
    
    # Base meal templates for each dosha
    meal_templates = {
        "vata": {
            "breakfast": [
                "Warm oatmeal with ghee, nuts, and honey",
                "Rice pudding with cardamom and almonds",
                "Warm quinoa porridge with dates",
                "Scrambled eggs with warm spices",
                "Warm milk with turmeric and honey"
            ],
            "lunch": [
                "Rice with dal and vegetables",
                "Quinoa with roasted root vegetables",
                "Warm soup with bread",
                "Rice with ghee and vegetables",
                "Warm pasta with vegetables"
            ],
            "dinner": [
                "Warm soup with rice",
                "Steamed vegetables with rice",
                "Warm dal with rice",
                "Vegetable curry with rice",
                "Warm pasta with vegetables"
            ],
            "snacks": [
                "Warm milk with nuts",
                "Dates with almonds",
                "Warm herbal tea",
                "Nuts and seeds",
                "Warm fruit compote"
            ]
        },
        "pitta": {
            "breakfast": [
                "Cooling fruit smoothie",
                "Oatmeal with coconut and berries",
                "Yogurt with honey and fruits",
                "Cool milk with cereal",
                "Fresh fruit salad"
            ],
            "lunch": [
                "Green salad with cooling vegetables",
                "Rice with dal and cooling vegetables",
                "Quinoa salad with vegetables",
                "Cool soup with bread",
                "Vegetable wrap with cooling ingredients"
            ],
            "dinner": [
                "Light vegetable curry with rice",
                "Cooling soup with bread",
                "Steamed vegetables with rice",
                "Light dal with rice",
                "Vegetable stir-fry with rice"
            ],
            "snacks": [
                "Coconut water",
                "Fresh fruits",
                "Cool herbal tea",
                "Yogurt with honey",
                "Cucumber slices"
            ]
        },
        "kapha": {
            "breakfast": [
                "Light fruit with honey",
                "Warm water with lemon",
                "Light toast with honey",
                "Warm herbal tea",
                "Light cereal with fruits"
            ],
            "lunch": [
                "Light vegetable soup",
                "Steamed vegetables with rice",
                "Light dal with vegetables",
                "Quinoa with vegetables",
                "Light pasta with vegetables"
            ],
            "dinner": [
                "Light soup with bread",
                "Steamed vegetables",
                "Light dal with rice",
                "Vegetable curry (light)",
                "Light pasta with vegetables"
            ],
            "snacks": [
                "Warm herbal tea",
                "Light fruits",
                "Warm water",
                "Light crackers",
                "Herbal tea"
            ]
        }
    }
    
    # Generate 15-day plan
    plan = {
        "primary_dosha": primary_dosha,
        "secondary_dosha": secondary_dosha,
        "duration_days": 15,
        "daily_plans": []
    }
    
    meals = meal_templates[primary_dosha]
    
    for day in range(1, 16):
        daily_plan = {
            "day": day,
            "breakfast": meals["breakfast"][day % len(meals["breakfast"])],
            "lunch": meals["lunch"][day % len(meals["lunch"])],
            "dinner": meals["dinner"][day % len(meals["dinner"])],
            "snacks": meals["snacks"][day % len(meals["snacks"])],
            "notes": f"Day {day} - Focus on {primary_dosha} balancing foods"
        }
        
        # Add secondary dosha considerations
        if secondary_dosha and secondary_dosha != primary_dosha:
            secondary_meals = meal_templates[secondary_dosha]
            if day % 3 == 0:  # Every 3rd day, incorporate secondary dosha
                daily_plan["breakfast"] = secondary_meals["breakfast"][day % len(secondary_meals["breakfast"])]
                daily_plan["notes"] += f" with {secondary_dosha} balancing elements"
        
        plan["daily_plans"].append(daily_plan)
    
    # Add general guidelines
    plan["general_guidelines"] = {
        "meal_timing": "Eat at regular intervals",
        "portion_size": "Moderate portions, not too heavy",
        "cooking_method": "Prefer warm, cooked foods",
        "hydration": "Drink warm water throughout the day",
        "exercise": "Light to moderate exercise daily"
    }
    
    return plan
