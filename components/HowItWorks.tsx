'use client'

import { Search, Handshake, Truck, Star } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Discover Local Farmers',
      description: 'Browse our directory of verified local farmers and their fresh produce. Use filters to find exactly what you\'re looking for.',
      color: 'bg-blue-500'
    },
    {
      icon: Handshake,
      title: 'Connect & Communicate',
      description: 'Message farmers directly to ask questions, discuss availability, and negotiate prices. Build relationships with your food producers.',
      color: 'bg-green-500'
    },
    {
      icon: Truck,
      title: 'Order & Delivery',
      description: 'Place orders for fresh produce and arrange convenient delivery or pickup. Track your orders in real-time.',
      color: 'bg-purple-500'
    },
    {
      icon: Star,
      title: 'Review & Rate',
      description: 'Share your experience and help build trust in the community. Your reviews help other buyers make informed decisions.',
      color: 'bg-yellow-500'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform makes it easy to connect with local farmers and get fresh, 
            sustainable produce delivered to your door.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Choose Local Food Marketplace?
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Sustainable</h4>
              <p className="text-gray-600">
                Support sustainable farming practices and reduce your carbon footprint.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💚</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Community</h4>
              <p className="text-gray-600">
                Build meaningful connections with local farmers and your community.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥬</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Fresh</h4>
              <p className="text-gray-600">
                Get the freshest produce possible, often harvested the same day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}