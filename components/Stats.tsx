'use client'

import { useState, useEffect } from 'react'

export default function Stats() {
  const [stats, setStats] = useState([
    { label: 'Active Farmers', value: 0, suffix: '+' },
    { label: 'Products Available', value: 0, suffix: '+' },
    { label: 'Orders Completed', value: 0, suffix: 'K+' },
    { label: 'Communities Served', value: 0, suffix: '+' },
  ])

  useEffect(() => {
    const targetValues = [500, 2500, 15, 25]
    
    const animateStats = () => {
      setStats(prevStats => 
        prevStats.map((stat, index) => {
          const target = targetValues[index]
          const increment = target / 50
          const newValue = Math.min(stat.value + increment, target)
          
          return {
            ...stat,
            value: Math.floor(newValue)
          }
        })
      )
    }

    const interval = setInterval(animateStats, 50)
    
    // Stop animation after 2.5 seconds
    setTimeout(() => {
      clearInterval(interval)
      setStats(prevStats => 
        prevStats.map((stat, index) => ({
          ...stat,
          value: targetValues[index]
        }))
      )
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Building Stronger Food Communities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform has created meaningful connections between farmers and consumers, 
            fostering sustainable local food systems.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary-600 mb-2">
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-lg text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-primary-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600 mb-2">$2.5M+</div>
            <div className="text-gray-600">Revenue Generated for Farmers</div>
          </div>
          <div className="text-center p-6 bg-secondary-50 rounded-lg">
            <div className="text-2xl font-bold text-secondary-600 mb-2">95%</div>
            <div className="text-gray-600">Customer Satisfaction Rate</div>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-2">40%</div>
            <div className="text-gray-600">Reduction in Food Miles</div>
          </div>
        </div>
      </div>
    </section>
  )
}