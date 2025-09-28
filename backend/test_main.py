from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Test API")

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
    return {"message": "Test API"}

@app.get("/api/quiz/questions")
def get_quiz_questions():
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
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
