import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf, Heart, Users, BookOpen, ArrowRight } from 'lucide-react'

const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  const doshas = [
    {
      name: 'Vata',
      description: 'Air & Space',
      characteristics: 'Creative, energetic, quick-thinking',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      name: 'Pitta',
      description: 'Fire & Water',
      characteristics: 'Intense, focused, determined',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      name: 'Kapha',
      description: 'Earth & Water',
      characteristics: 'Calm, patient, grounded',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ]

  const features = [
    {
      icon: <Heart className="w-8 h-8 text-ayurveda-primary" />,
      title: 'Personalized Diet Plans',
      description: 'Get customized meal plans based on your unique dosha constitution'
    },
    {
      icon: <Leaf className="w-8 h-8 text-ayurveda-primary" />,
      title: 'Natural Healing',
      description: 'Discover the power of Ayurvedic principles for optimal health'
    },
    {
      icon: <Users className="w-8 h-8 text-ayurveda-primary" />,
      title: 'Expert Guidance',
      description: 'Access traditional wisdom through modern technology'
    },
    {
      icon: <BookOpen className="w-8 h-8 text-ayurveda-primary" />,
      title: 'Educational Content',
      description: 'Learn about doshas, prakriti, and Ayurvedic lifestyle'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Leaf className="w-8 h-8 text-ayurveda-primary mr-2" />
              <h1 className="text-2xl font-bold text-ayurveda-primary">Ayurveda Diet Bot</h1>
            </div>
            <button
              onClick={() => navigate('/chat')}
              className="btn-primary"
            >
              Start Chat
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover Your
            <span className="text-ayurveda-primary"> Ayurvedic</span>
            <br />
            Constitution
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Take our comprehensive dosha quiz and receive personalized diet recommendations 
            based on ancient Ayurvedic wisdom, tailored to your unique body type and health goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="btn-primary text-lg px-8 py-4"
            >
              Get Started
              <ArrowRight className="w-5 h-5 ml-2 inline" />
            </button>
            <button
              onClick={() => navigate('/chat')}
              className="btn-secondary text-lg px-8 py-4"
            >
              Start Chat
            </button>
          </div>
        </div>
      </section>

      {/* About Doshas Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Understanding the Three Doshas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              According to Ayurveda, every person has a unique combination of three fundamental energies 
              that govern all physical and mental processes.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {doshas.map((dosha, index) => (
              <div key={index} className={`card ${dosha.bgColor}`}>
                <h3 className={`text-2xl font-bold ${dosha.color} mb-4`}>
                  {dosha.name}
                </h3>
                <p className="text-lg font-medium text-gray-700 mb-2">
                  {dosha.description}
                </p>
                <p className="text-gray-600">
                  {dosha.characteristics}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Ayurveda Bot?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the perfect blend of ancient wisdom and modern technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ayurveda-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Health?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Start your journey to better health with personalized Ayurvedic guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="bg-white text-ayurveda-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate('/chat')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-ayurveda-primary transition-colors duration-200"
            >
              Chat with Bot
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="w-8 h-8 text-ayurveda-accent mr-2" />
            <h3 className="text-2xl font-bold">Ayurveda Diet Bot</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Your personal guide to Ayurvedic wellness and balanced living
          </p>
          <p className="text-sm text-gray-500">
            © 2024 Ayurveda Diet Bot. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
