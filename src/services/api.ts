import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface QuizQuestion {
  id: number
  category: string
  question: string
  options: Array<{
    text: string
    dosha: string
    weight: number
  }>
}

export interface DoshaResult {
  id: number
  primary_dosha: string
  secondary_dosha?: string
  scores: {
    vata: number
    pitta: number
    kapha: number
  }
  recommendations: any
}

export interface DietPlan {
  id: number
  primary_dosha: string
  secondary_dosha?: string
  plan_data: any
  duration_days: number
}

export const apiService = {
  // Create user
  createUser: async (userData: {name: string, email: string, age?: number, gender?: string}) => {
    const response = await api.post('/users', userData)
    return response.data
  },

  // Get quiz questions
  getQuizQuestions: async (): Promise<QuizQuestion[]> => {
    const response = await api.get('/quiz/questions')
    return response.data
  },

  // Calculate dosha results
  calculateDoshas: async (userId: number, answers: any[]): Promise<DoshaResult> => {
    const response = await api.post('/quiz/calculate', {
      user_id: userId,
      answers
    })
    return response.data
  },

  // Update lifestyle information
  updateLifestyle: async (userId: number, lifestyle: any) => {
    const response = await api.post(`/lifestyle?user_id=${userId}`, lifestyle)
    return response.data
  },

  // Generate diet plan
  generateDietPlan: async (userId: number, durationDays: number = 15): Promise<DietPlan> => {
    const response = await api.post('/diet-plan', {
      user_id: userId,
      duration_days: durationDays
    })
    return response.data
  },

  // Get user history
  getUserHistory: async (userId: number) => {
    const response = await api.get(`/user/${userId}/history`)
    return response.data
  }
}

export default api
