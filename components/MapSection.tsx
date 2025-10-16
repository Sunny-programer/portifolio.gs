'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, Clock, Phone } from 'lucide-react'

interface FarmerLocation {
  id: number
  name: string
  farmName: string
  lat: number
  lng: number
  specialties: string[]
  isOpen: boolean
  nextDelivery: string
  rating: number
  distance: string
}

export default function MapSection() {
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerLocation | null>(null)
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)

  const farmers: FarmerLocation[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      farmName: 'Green Valley Farm',
      lat: 40.7128,
      lng: -74.0060,
      specialties: ['Organic Vegetables', 'Fresh Herbs'],
      isOpen: true,
      nextDelivery: 'Tomorrow',
      rating: 4.9,
      distance: '2.3 miles'
    },
    {
      id: 2,
      name: 'Mike Chen',
      farmName: 'Sunrise Orchards',
      lat: 40.7589,
      lng: -73.9851,
      specialties: ['Seasonal Fruits', 'Honey'],
      isOpen: false,
      nextDelivery: 'Friday',
      rating: 4.8,
      distance: '5.1 miles'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      farmName: 'Meadowbrook Dairy',
      lat: 40.6892,
      lng: -74.0445,
      specialties: ['Fresh Dairy', 'Free-range Eggs'],
      isOpen: true,
      nextDelivery: 'Today',
      rating: 4.9,
      distance: '3.7 miles'
    },
    {
      id: 4,
      name: 'David Thompson',
      farmName: 'Heritage Grains',
      lat: 40.6782,
      lng: -73.9442,
      specialties: ['Ancient Grains', 'Flour'],
      isOpen: true,
      nextDelivery: 'Wednesday',
      rating: 4.7,
      distance: '8.2 miles'
    }
  ]

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.log('Error getting location:', error)
          // Default to New York City
          setUserLocation({ lat: 40.7128, lng: -74.0060 })
        }
      )
    } else {
      setUserLocation({ lat: 40.7128, lng: -74.0060 })
    }
  }, [])

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Find Farmers Near You
          </h2>
          <p className="text-xl text-gray-600">
            Discover local farmers and their delivery zones on our interactive map
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
              {/* Map placeholder with farmer markers */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100">
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#22c55e" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#grid)" />
                  </svg>
                </div>
                
                {/* Farmer markers */}
                {farmers.map((farmer, index) => (
                  <button
                    key={farmer.id}
                    onClick={() => setSelectedFarmer(farmer)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${
                      selectedFarmer?.id === farmer.id 
                        ? 'scale-125 z-10' 
                        : 'hover:scale-110'
                    } transition-transform duration-200`}
                    style={{
                      left: `${20 + (index * 20)}%`,
                      top: `${30 + (index % 2) * 30}%`
                    }}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                      farmer.isOpen ? 'bg-green-500' : 'bg-gray-400'
                    }`}>
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded px-2 py-1 shadow-lg text-xs font-medium whitespace-nowrap">
                      {farmer.farmName}
                    </div>
                  </button>
                ))}

                {/* User location */}
                {userLocation && (
                  <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{
                    left: '50%',
                    top: '50%'
                  }}>
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                      <Navigation className="h-3 w-3 text-white" />
                    </div>
                  </div>
                )}
              </div>

              {/* Map controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <button className="bg-white rounded-lg p-2 shadow-lg hover:bg-gray-50">
                  <Navigation className="h-4 w-4" />
                </button>
                <button className="bg-white rounded-lg p-2 shadow-lg hover:bg-gray-50">
                  <span className="text-sm">+</span>
                </button>
                <button className="bg-white rounded-lg p-2 shadow-lg hover:bg-gray-50">
                  <span className="text-sm">-</span>
                </button>
              </div>

              {/* Map legend */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                <div className="text-sm font-medium text-gray-900 mb-2">Legend</div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Open Now</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span>Closed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Your Location</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farmer List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Nearby Farmers</h3>
            {farmers.map((farmer) => (
              <div
                key={farmer.id}
                onClick={() => setSelectedFarmer(farmer)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  selectedFarmer?.id === farmer.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{farmer.farmName}</h4>
                    <p className="text-sm text-gray-600">{farmer.name}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-medium">{farmer.rating}</span>
                    <span className="text-yellow-500">★</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span>{farmer.distance}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <Clock className="h-3 w-3 mr-1" />
                  <span>Next delivery: {farmer.nextDelivery}</span>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {farmer.specialties.slice(0, 2).map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Farmer Details */}
        {selectedFarmer && (
          <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{selectedFarmer.farmName}</h3>
                <p className="text-gray-600">by {selectedFarmer.name}</p>
              </div>
              <button
                onClick={() => setSelectedFarmer(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedFarmer.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Contact & Info</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{selectedFarmer.distance} away</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Next delivery: {selectedFarmer.nextDelivery}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    <span>Contact farmer</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex space-x-4">
              <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                View Full Profile
              </button>
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Message
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}