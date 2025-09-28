import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Calendar, Utensils, Clock, Sun, Moon, Coffee } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { apiService, DietPlan as DietPlanType } from '../services/api'

const DietPlan: React.FC = () => {
  const navigate = useNavigate()
  const { user, doshaResult } = useUser()
  const [dietPlan, setDietPlan] = useState<DietPlanType | null>(null)
  const [loading, setLoading] = useState(false)
  const [selectedDay, setSelectedDay] = useState(1)

  useEffect(() => {
    if (doshaResult) {
      generateDietPlan()
    } else {
      navigate('/quiz')
    }
  }, [])

  const generateDietPlan = async () => {
    if (!doshaResult) return

    setLoading(true)
    try {
      // Generate diet plan locally
      const plan = generateDietPlanLocally()
      setDietPlan(plan)
    } catch (error) {
      console.error('Error generating diet plan:', error)
      alert('Error generating diet plan. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const generateDietPlanLocally = () => {
    const primaryDosha = doshaResult?.primary_dosha || 'vata'
    const secondaryDosha = doshaResult?.secondary_dosha
    
    const mealTemplates = {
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
    
    const meals = mealTemplates[primaryDosha as keyof typeof mealTemplates]
    const dailyPlans = []
    
    for (let day = 1; day <= 15; day++) {
      dailyPlans.push({
        day: day,
        breakfast: meals.breakfast[day % meals.breakfast.length],
        lunch: meals.lunch[day % meals.lunch.length],
        dinner: meals.dinner[day % meals.dinner.length],
        snacks: meals.snacks[day % meals.snacks.length],
        notes: `Day ${day} - Focus on ${primaryDosha} balancing foods`
      })
    }
    
    const planData = {
      primary_dosha: primaryDosha,
      secondary_dosha: secondaryDosha,
      duration_days: 15,
      daily_plans: dailyPlans,
      general_guidelines: {
        meal_timing: "Eat at regular intervals",
        portion_size: "Moderate portions, not too heavy",
        cooking_method: "Prefer warm, cooked foods",
        hydration: "Drink warm water throughout the day",
        exercise: "Light to moderate exercise daily"
      }
    }
    
    return {
      id: Date.now(),
      primary_dosha: primaryDosha,
      secondary_dosha: secondaryDosha,
      plan_data: planData,
      duration_days: 15
    }
  }

  const getMealIcon = (meal: string) => {
    switch (meal.toLowerCase()) {
      case 'breakfast': return <Sun className="w-5 h-5" />
      case 'lunch': return <Utensils className="w-5 h-5" />
      case 'dinner': return <Moon className="w-5 h-5" />
      case 'snacks': return <Coffee className="w-5 h-5" />
      default: return <Utensils className="w-5 h-5" />
    }
  }

  const getMealColor = (meal: string) => {
    switch (meal.toLowerCase()) {
      case 'breakfast': return 'text-yellow-600 bg-yellow-50'
      case 'lunch': return 'text-green-600 bg-green-50'
      case 'dinner': return 'text-blue-600 bg-blue-50'
      case 'snacks': return 'text-purple-600 bg-purple-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ayurveda-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your personalized diet plan...</p>
        </div>
      </div>
    )
  }

  if (!dietPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No diet plan available</p>
          <button onClick={() => navigate('/quiz')} className="btn-primary">
            Take Quiz First
          </button>
        </div>
      </div>
    )
  }

  const currentDay = dietPlan.plan_data.daily_plans.find(day => day.day === selectedDay)

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/results')}
            className="flex items-center text-gray-600 hover:text-ayurveda-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Results
          </button>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Download Plan
          </button>
        </div>

        {/* Plan Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your 15-Day Diet Plan
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Personalized for {dietPlan.primary_dosha.toUpperCase()}
            {dietPlan.secondary_dosha && ` + ${dietPlan.secondary_dosha.toUpperCase()}`} constitution
          </p>
          <div className="flex justify-center items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            {dietPlan.duration_days} days • Generated on {new Date().toLocaleDateString()}
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Day Selector */}
          <div className="lg:col-span-1">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Select Day</h3>
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
                {Array.from({ length: 15 }, (_, i) => i + 1).map(day => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`p-3 rounded-lg text-center font-medium transition-colors ${
                      selectedDay === day
                        ? 'bg-ayurveda-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Day {day}
                  </button>
                ))}
              </div>
            </div>

            {/* General Guidelines */}
            <div className="card mt-6">
              <h3 className="text-lg font-semibold mb-4">Guidelines</h3>
              <div className="space-y-3 text-sm">
                {Object.entries(dietPlan.plan_data.general_guidelines || {}).map(([key, value]) => (
                  <div key={key}>
                    <div className="font-medium capitalize text-gray-700">
                      {key.replace('_', ' ')}:
                    </div>
                    <div className="text-gray-600">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Daily Plan */}
          <div className="lg:col-span-3">
            {currentDay ? (
              <div className="space-y-6">
                {/* Day Header */}
                <div className="card">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-ayurveda-primary mb-2">
                      Day {currentDay.day}
                    </h2>
                    <p className="text-gray-600">{currentDay.notes}</p>
                  </div>
                </div>

                {/* Meals */}
                <div className="grid md:grid-cols-2 gap-6">
                  {['breakfast', 'lunch', 'dinner', 'snacks'].map(meal => (
                    <div key={meal} className="card">
                      <div className={`flex items-center mb-4 ${getMealColor(meal)} p-3 rounded-lg`}>
                        {getMealIcon(meal)}
                        <h3 className="text-lg font-semibold ml-2 capitalize">{meal}</h3>
                      </div>
                      <p className="text-gray-700">{currentDay[meal as keyof typeof currentDay]}</p>
                    </div>
                  ))}
                </div>

                {/* Daily Tips */}
                <div className="card bg-ayurveda-light">
                  <h3 className="text-lg font-semibold text-ayurveda-primary mb-3">
                    Daily Tips
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Eat your meals at regular times</li>
                    <li>• Chew your food slowly and mindfully</li>
                    <li>• Stay hydrated with warm water</li>
                    <li>• Avoid eating when stressed or emotional</li>
                    <li>• Listen to your body's hunger and fullness cues</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <p className="text-gray-600">No plan available for this day</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/chat')}
            className="btn-primary mr-4"
          >
            Chat with Bot
          </button>
          <button
            onClick={() => navigate('/results')}
            className="btn-secondary"
          >
            View Recommendations
          </button>
        </div>
      </div>
    </div>
  )
}

export default DietPlan
