import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Bot, User, ArrowLeft, MessageCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  type?: 'text' | 'quiz' | 'recommendation'
}

const Chatbot: React.FC = () => {
  const navigate = useNavigate()
  const { user, setUser, doshaResult, setDoshaResult } = useUser()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize chat with welcome message
    if (messages.length === 0) {
      addMessage('bot', 'Namaste! Welcome to your Ayurvedic wellness journey. I\'m here to help you discover your dosha constitution and provide personalized diet recommendations. How can I assist you today?')
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const addMessage = (sender: 'user' | 'bot', text: string, type: 'text' | 'quiz' | 'recommendation' = 'text') => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      type
    }
    setMessages(prev => [...prev, message])
  }

  const simulateTyping = (callback: () => void) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, 1000 + Math.random() * 1000)
  }

  const handleUserInput = (text: string) => {
    addMessage('user', text)
    setInputText('')
    
    // Process user input and generate bot response
    simulateTyping(() => {
      const response = generateBotResponse(text)
      addMessage('bot', response)
    })
  }

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()
    
    // Greeting responses
    if (input.includes('hello') || input.includes('hi') || input.includes('namaste')) {
      return 'Namaste! I\'m delighted to meet you. I\'m here to guide you through your Ayurvedic wellness journey. Would you like to take our dosha quiz to discover your constitution, or do you have any specific health concerns you\'d like to discuss?'
    }
    
    // Quiz related
    if (input.includes('quiz') || input.includes('dosha') || input.includes('constitution')) {
      return 'Excellent! The dosha quiz is a great way to understand your unique constitution. It will help me provide you with personalized recommendations. Would you like to take the quiz now? It takes about 5-10 minutes and consists of 10 questions about your body type, digestion, energy patterns, and temperament.'
    }
    
    // Health concerns
    if (input.includes('health') || input.includes('problem') || input.includes('issue') || input.includes('concern')) {
      return 'I understand you have health concerns. Ayurveda offers holistic solutions for various health issues. To provide you with the most accurate guidance, I recommend first taking our dosha quiz. This will help me understand your constitution and provide targeted recommendations. What specific health issues are you experiencing?'
    }
    
    // Diet related
    if (input.includes('diet') || input.includes('food') || input.includes('eat') || input.includes('meal')) {
      return 'Diet is a cornerstone of Ayurvedic wellness! The right foods can balance your doshas and promote optimal health. Once we determine your dosha constitution through the quiz, I can provide you with specific food recommendations, meal plans, and dietary guidelines tailored to your unique needs.'
    }
    
    // Lifestyle
    if (input.includes('lifestyle') || input.includes('routine') || input.includes('daily') || input.includes('habit')) {
      return 'Lifestyle plays a crucial role in Ayurvedic wellness. This includes your daily routine, sleep patterns, stress levels, and activity. After the dosha quiz, I can provide personalized lifestyle recommendations including optimal meal times, exercise suggestions, and daily routines that align with your constitution.'
    }
    
    // Results and recommendations
    if (input.includes('result') || input.includes('recommendation') || input.includes('advice')) {
      if (doshaResult) {
        return `Based on your dosha analysis, you are primarily ${doshaResult.primary_dosha} with ${doshaResult.secondary_dosha || 'balanced'} tendencies. I can provide detailed recommendations for foods to include and avoid, lifestyle changes, and even generate a personalized 15-day diet plan for you. Would you like to see your detailed recommendations?`
      } else {
        return 'To provide you with personalized recommendations, I need to understand your dosha constitution first. Please take our quiz, and then I can give you detailed dietary and lifestyle advice tailored to your unique needs.'
      }
    }
    
    // Diet plan
    if (input.includes('plan') || input.includes('15 day') || input.includes('meal plan')) {
      if (doshaResult) {
        return 'I can create a personalized 15-day diet plan based on your dosha constitution. This will include daily meal suggestions, optimal eating times, and specific foods that will help balance your constitution. Would you like me to generate this plan for you?'
      } else {
        return 'To create a personalized diet plan, I first need to understand your dosha constitution. Please take our quiz, and then I can generate a detailed 15-day meal plan tailored to your needs.'
      }
    }
    
    // Help
    if (input.includes('help') || input.includes('what can you do')) {
      return 'I can help you with several things:\n\n1. **Dosha Quiz**: Discover your Ayurvedic constitution\n2. **Diet Recommendations**: Foods to include and avoid based on your dosha\n3. **Lifestyle Guidance**: Daily routines and habits for optimal health\n4. **15-Day Diet Plan**: Personalized meal plans\n5. **Health Advice**: General Ayurvedic wellness guidance\n\nWhat would you like to explore first?'
    }
    
    // Default responses
    const defaultResponses = [
      'That\'s interesting! To provide you with the most helpful guidance, I\'d recommend starting with our dosha quiz. This will help me understand your unique constitution and provide personalized recommendations.',
      'I\'m here to help you with your Ayurvedic wellness journey. Would you like to take our dosha quiz to get started, or do you have specific questions about Ayurveda?',
      'Great question! To give you the most accurate advice, I need to understand your dosha constitution first. The quiz is quick and will help me provide personalized recommendations for your health and wellness.',
      'I\'d love to help you with that! Let\'s start by discovering your dosha constitution through our quiz. This will enable me to provide you with tailored dietary and lifestyle recommendations.'
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputText.trim()) {
      handleUserInput(inputText.trim())
    }
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'quiz':
        if (user) {
          navigate('/quiz')
        } else {
          navigate('/register')
        }
        break
      case 'results':
        if (doshaResult) {
          navigate('/results')
        } else if (user) {
          addMessage('bot', 'You need to take the dosha quiz first to see your results. Would you like to start the quiz?')
        } else {
          addMessage('bot', 'Please create a profile first, then take the dosha quiz to see your results.')
        }
        break
      case 'diet-plan':
        if (doshaResult) {
          navigate('/diet-plan')
        } else if (user) {
          addMessage('bot', 'I need to know your dosha constitution first. Please take the quiz, and then I can create a personalized diet plan for you.')
        } else {
          addMessage('bot', 'Please create a profile and take the dosha quiz first, then I can create a personalized diet plan for you.')
        }
        break
      default:
        handleUserInput(action)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/')}
                className="mr-4 text-gray-600 hover:text-ayurveda-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-ayurveda-primary rounded-full flex items-center justify-center mr-3">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">Ayurveda Bot</h1>
                  <p className="text-sm text-gray-500">Your wellness companion</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
            <button
              onClick={() => handleQuickAction('quiz')}
              className="btn-secondary text-sm px-4 py-2"
            >
              {user ? 'Take Quiz' : 'Get Started'}
            </button>
              {doshaResult && (
                <>
                  <button
                    onClick={() => handleQuickAction('results')}
                    className="btn-secondary text-sm px-4 py-2"
                  >
                    View Results
                  </button>
                  <button
                    onClick={() => handleQuickAction('diet-plan')}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Diet Plan
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-ayurveda-primary text-white'
                    : 'bg-white text-gray-900 shadow-sm'
                }`}
              >
                <div className="flex items-start">
                  {message.sender === 'bot' && (
                    <Bot className="w-4 h-4 mr-2 mt-1 text-ayurveda-primary flex-shrink-0" />
                  )}
                  {message.sender === 'user' && (
                    <User className="w-4 h-4 mr-2 mt-1 text-white flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-900 shadow-sm max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                <div className="flex items-center">
                  <Bot className="w-4 h-4 mr-2 text-ayurveda-primary" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="p-4 bg-white border-t">
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => handleQuickAction('Take the dosha quiz')}
              className="px-3 py-1 bg-ayurveda-light text-ayurveda-primary rounded-full text-sm hover:bg-ayurveda-accent transition-colors"
            >
              Take Quiz
            </button>
            <button
              onClick={() => handleQuickAction('Tell me about my diet')}
              className="px-3 py-1 bg-ayurveda-light text-ayurveda-primary rounded-full text-sm hover:bg-ayurveda-accent transition-colors"
            >
              Diet Advice
            </button>
            <button
              onClick={() => handleQuickAction('What lifestyle changes should I make?')}
              className="px-3 py-1 bg-ayurveda-light text-ayurveda-primary rounded-full text-sm hover:bg-ayurveda-accent transition-colors"
            >
              Lifestyle Tips
            </button>
            <button
              onClick={() => handleQuickAction('help')}
              className="px-3 py-1 bg-ayurveda-light text-ayurveda-primary rounded-full text-sm hover:bg-ayurveda-accent transition-colors"
            >
              Help
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me about Ayurveda, your health, or diet..."
              className="flex-1 input-field"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Chatbot
