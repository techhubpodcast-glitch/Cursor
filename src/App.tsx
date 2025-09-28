import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import UserRegistration from './components/UserRegistration'
import Chatbot from './components/Chatbot'
import DoshaQuiz from './components/DoshaQuiz'
import Results from './components/Results'
import DietPlan from './components/DietPlan'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-ayurveda-light to-white">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<UserRegistration />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/quiz" element={<DoshaQuiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/diet-plan" element={<DietPlan />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App
