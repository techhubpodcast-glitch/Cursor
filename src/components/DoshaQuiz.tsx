import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import { apiService, QuizQuestion } from '../services/api'
import { useUser } from '../context/UserContext'

const DoshaQuiz: React.FC = () => {
  const navigate = useNavigate()
  const { user, setDoshaResult } = useUser()
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Array<{question_id: number, selected_option: string}>>([])
  const [loading, setLoading] = useState(false)
  const [selectedOption, setSelectedOption] = useState<string>('')

  useEffect(() => {
    loadQuestions()
  }, [])

  const loadQuestions = async () => {
    try {
      // For now, use hardcoded questions to avoid backend issues
      const hardcodedQuestions = [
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
      setQuestions(hardcodedQuestions)
    } catch (error) {
      console.error('Error loading questions:', error)
    }
  }

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option)
  }

  const handleNext = () => {
    if (selectedOption) {
      const newAnswer = {
        question_id: questions[currentQuestion].id,
        selected_option: selectedOption
      }
      
      setAnswers(prev => [...prev, newAnswer])
      setSelectedOption('')
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1)
      } else {
        submitQuiz()
      }
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
      // Restore previous answer if exists
      const prevAnswer = answers.find(a => a.question_id === questions[currentQuestion - 1].id)
      setSelectedOption(prevAnswer?.selected_option || '')
    }
  }

  const submitQuiz = async () => {
    setLoading(true)
    try {
      // Calculate dosha results locally
      const result = calculateDoshasLocally(answers)
      setDoshaResult(result)
      navigate('/results')
    } catch (error) {
      console.error('Error calculating dosha results:', error)
      alert('Error calculating dosha results. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const calculateDoshasLocally = (answers: Array<{question_id: number, selected_option: string}>) => {
    const scores = {"vata": 0, "pitta": 0, "kapha": 0}
    
    for (const answer of answers) {
      const questionId = answer.question_id
      const selectedOption = answer.selected_option
      
      // Find the question and selected option
      const question = questions.find(q => q.id === questionId)
      if (!question) continue
      
      const option = question.options.find(opt => opt.text === selectedOption)
      if (!option) continue
      
      // Add weighted score
      const dosha = option.dosha
      const weight = option.weight
      scores[dosha] += weight
    }
    
    // Calculate percentages
    const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0)
    if (totalScore > 0) {
      Object.keys(scores).forEach(dosha => {
        scores[dosha] = (scores[dosha] / totalScore) * 100
      })
    }
    
    // Determine primary and secondary doshas
    const sortedDoshas = Object.entries(scores).sort((a, b) => b[1] - a[1])
    const primaryDosha = sortedDoshas[0][0]
    const secondaryDosha = sortedDoshas[1][1] > 0 ? sortedDoshas[1][0] : null
    
    // Generate recommendations
    const recommendations = generateRecommendations(primaryDosha, secondaryDosha)
    
    return {
      id: Date.now(), // Temporary ID
      primary_dosha: primaryDosha,
      secondary_dosha: secondaryDosha,
      scores: scores,
      recommendations: recommendations
    }
  }

  const generateRecommendations = (primaryDosha: string, secondaryDosha?: string) => {
    const recommendations = {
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
    
    const primaryRec = recommendations[primaryDosha as keyof typeof recommendations]
    const result = {
      "primary_dosha": primaryDosha,
      "secondary_dosha": secondaryDosha,
      "foods_to_include": primaryRec.foods_to_include,
      "foods_to_avoid": primaryRec.foods_to_avoid,
      "lifestyle_changes": primaryRec.lifestyle_changes,
      "best_times_to_eat": primaryRec.best_times_to_eat
    }
    
    // Add secondary dosha considerations if present
    if (secondaryDosha && secondaryDosha !== primaryDosha) {
      const secondaryRec = recommendations[secondaryDosha as keyof typeof recommendations]
      result["secondary_considerations"] = {
        "foods_to_include": secondaryRec.foods_to_include.slice(0, 3), // Top 3
        "foods_to_avoid": secondaryRec.foods_to_avoid.slice(0, 3), // Top 3
        "lifestyle_changes": secondaryRec.lifestyle_changes.slice(0, 2) // Top 2
      }
    }
    
    return result
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ayurveda-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quiz questions...</p>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-ayurveda-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <div className="text-sm text-gray-500">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-ayurveda-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="card mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {question.question}
            </h2>
            <p className="text-gray-600 capitalize">
              Category: {question.category.replace('_', ' ')}
            </p>
          </div>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(option.text)}
                className={`quiz-option ${
                  selectedOption === option.text ? 'selected' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-left">{option.text}</span>
                  {selectedOption === option.text && (
                    <CheckCircle className="w-5 h-5 text-ayurveda-primary" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!selectedOption || loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Calculating...
              </div>
            ) : currentQuestion === questions.length - 1 ? (
              'Submit Quiz'
            ) : (
              <>
                Next
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </button>
        </div>

        {/* Quiz Tips */}
        <div className="mt-8 bg-ayurveda-light p-6 rounded-lg">
          <h3 className="font-semibold text-ayurveda-primary mb-2">
            Quiz Tips:
          </h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Answer based on your natural tendencies, not temporary conditions</li>
            <li>• Choose the option that best describes you most of the time</li>
            <li>• Be honest for the most accurate results</li>
            <li>• You can go back and change your answers if needed</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default DoshaQuiz
