import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Share2, Calendar, Utensils, Heart } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { apiService } from '../services/api'

const Results: React.FC = () => {
  const navigate = useNavigate()
  const { doshaResult, user, updateUser } = useUser()
  const [showLifestyleForm, setShowLifestyleForm] = useState(false)
  const [lifestyleData, setLifestyleData] = useState({
    sleep_hours: 8,
    stress_level: 'medium',
    dietary_preferences: 'vegetarian',
    health_concerns: '',
    activity_level: 'moderate'
  })
  const [loading, setLoading] = useState(false)

  if (!doshaResult) {
    navigate('/quiz')
    return null
  }

  const handleLifestyleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user?.id) return

    setLoading(true)
    try {
      await apiService.updateLifestyle(user.id, lifestyleData)
      updateUser(lifestyleData)
      setShowLifestyleForm(false)
    } catch (error) {
      console.error('Error updating lifestyle:', error)
      alert('Error updating lifestyle information')
    } finally {
      setLoading(false)
    }
  }

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'text-blue-600'
      case 'pitta': return 'text-red-600'
      case 'kapha': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const getDoshaDescription = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'Air & Space - Creative, energetic, quick-thinking'
      case 'pitta': return 'Fire & Water - Intense, focused, determined'
      case 'kapha': return 'Earth & Water - Calm, patient, grounded'
      default: return ''
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 40) return 'text-green-600'
    if (score >= 25) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-ayurveda-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <div className="flex gap-2">
            <button className="btn-secondary">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="btn-secondary">
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        </div>

        {/* Results Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Dosha Analysis
          </h1>
          <p className="text-xl text-gray-600">
            Based on your responses, here's your Ayurvedic constitution
          </p>
        </div>

        {/* Primary Dosha */}
        <div className="card mb-8">
          <div className="text-center mb-6">
            <h2 className={`text-3xl font-bold ${getDoshaColor(doshaResult.primary_dosha)} mb-2`}>
              Primary: {doshaResult.primary_dosha.toUpperCase()}
            </h2>
            <p className="text-lg text-gray-600">
              {getDoshaDescription(doshaResult.primary_dosha)}
            </p>
          </div>

          {/* Dosha Scores */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {Object.entries(doshaResult.scores).map(([dosha, score]) => (
              <div key={dosha} className="text-center">
                <div className="text-2xl font-bold mb-2">
                  <span className={getScoreColor(score)}>{score.toFixed(1)}%</span>
                </div>
                <div className={`text-lg font-semibold ${getDoshaColor(dosha)}`}>
                  {dosha.toUpperCase()}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className={`h-2 rounded-full ${
                      dosha === 'vata' ? 'bg-blue-500' :
                      dosha === 'pitta' ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {doshaResult.secondary_dosha && (
            <div className="text-center">
              <h3 className={`text-xl font-semibold ${getDoshaColor(doshaResult.secondary_dosha)}`}>
                Secondary: {doshaResult.secondary_dosha.toUpperCase()}
              </h3>
              <p className="text-gray-600">
                Your constitution also shows {doshaResult.secondary_dosha} tendencies
              </p>
            </div>
          )}
        </div>

        {/* Recommendations */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Foods to Include */}
          <div className="card">
            <div className="flex items-center mb-4">
              <Utensils className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-xl font-semibold text-green-600">Foods to Include</h3>
            </div>
            <ul className="space-y-2">
              {doshaResult.recommendations?.foods_to_include?.map((food: string, index: number) => (
                <li key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  {food}
                </li>
              ))}
            </ul>
          </div>

          {/* Foods to Avoid */}
          <div className="card">
            <div className="flex items-center mb-4">
              <Utensils className="w-6 h-6 text-red-600 mr-2" />
              <h3 className="text-xl font-semibold text-red-600">Foods to Avoid</h3>
            </div>
            <ul className="space-y-2">
              {doshaResult.recommendations?.foods_to_avoid?.map((food: string, index: number) => (
                <li key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  {food}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lifestyle Changes */}
        <div className="card mb-8">
          <div className="flex items-center mb-4">
            <Heart className="w-6 h-6 text-ayurveda-primary mr-2" />
            <h3 className="text-xl font-semibold text-ayurveda-primary">Lifestyle Recommendations</h3>
          </div>
          <ul className="space-y-2">
            {doshaResult.recommendations?.lifestyle_changes?.map((change: string, index: number) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-ayurveda-primary rounded-full mr-3 mt-2"></div>
                {change}
              </li>
            ))}
          </ul>
        </div>

        {/* Best Times to Eat */}
        {doshaResult.recommendations?.best_times_to_eat && (
          <div className="card mb-8">
            <div className="flex items-center mb-4">
              <Calendar className="w-6 h-6 text-ayurveda-primary mr-2" />
              <h3 className="text-xl font-semibold text-ayurveda-primary">Optimal Meal Times</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(doshaResult.recommendations.best_times_to_eat).map(([meal, time]) => (
                <div key={meal} className="text-center p-4 bg-ayurveda-light rounded-lg">
                  <div className="font-semibold capitalize">{meal}</div>
                  <div className="text-ayurveda-primary font-medium">{time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lifestyle Form */}
        {!showLifestyleForm ? (
          <div className="text-center mb-8">
            <button
              onClick={() => setShowLifestyleForm(true)}
              className="btn-primary mr-4"
            >
              Update Lifestyle Info
            </button>
            <button
              onClick={() => navigate('/diet-plan')}
              className="btn-secondary"
            >
              Generate Diet Plan
            </button>
          </div>
        ) : (
          <div className="card mb-8">
            <h3 className="text-xl font-semibold mb-4">Lifestyle Information</h3>
            <form onSubmit={handleLifestyleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sleep Hours per Night
                  </label>
                  <input
                    type="number"
                    min="4"
                    max="12"
                    value={lifestyleData.sleep_hours}
                    onChange={(e) => setLifestyleData(prev => ({...prev, sleep_hours: parseInt(e.target.value)}))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stress Level
                  </label>
                  <select
                    value={lifestyleData.stress_level}
                    onChange={(e) => setLifestyleData(prev => ({...prev, stress_level: e.target.value}))}
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dietary Preferences
                  </label>
                  <select
                    value={lifestyleData.dietary_preferences}
                    onChange={(e) => setLifestyleData(prev => ({...prev, dietary_preferences: e.target.value}))}
                    className="input-field"
                  >
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="non-vegetarian">Non-Vegetarian</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Activity Level
                  </label>
                  <select
                    value={lifestyleData.activity_level}
                    onChange={(e) => setLifestyleData(prev => ({...prev, activity_level: e.target.value}))}
                    className="input-field"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Active</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Health Concerns (optional)
                </label>
                <textarea
                  value={lifestyleData.health_concerns}
                  onChange={(e) => setLifestyleData(prev => ({...prev, health_concerns: e.target.value}))}
                  className="input-field"
                  rows={3}
                  placeholder="Any specific health issues or concerns..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                >
                  {loading ? 'Saving...' : 'Save Lifestyle Info'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLifestyleForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Action Buttons */}
        <div className="text-center">
          <button
            onClick={() => navigate('/diet-plan')}
            className="btn-primary text-lg px-8 py-4"
          >
            Generate 15-Day Diet Plan
          </button>
        </div>
      </div>
    </div>
  )
}

export default Results
