'use client'

import { useState } from 'react'
import { Star, MapPin, Calendar, MessageCircle, Heart } from 'lucide-react'

interface Farmer {
  id: number
  name: string
  farmName: string
  image: string
  rating: number
  reviewCount: number
  location: string
  specialties: string[]
  distance: string
  isOnline: boolean
  products: string[]
  nextDelivery: string
}

export default function FeaturedFarmers() {
  const [favoriteFarmers, setFavoriteFarmers] = useState<number[]>([])

  const farmers: Farmer[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      farmName: 'Green Valley Farm',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 4.9,
      reviewCount: 127,
      location: 'North Side',
      specialties: ['Organic Vegetables', 'Fresh Herbs'],
      distance: '2.3 miles',
      isOnline: true,
      products: ['Tomatoes', 'Lettuce', 'Basil', 'Carrots'],
      nextDelivery: 'Tomorrow'
    },
    {
      id: 2,
      name: 'Mike Chen',
      farmName: 'Sunrise Orchards',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 4.8,
      reviewCount: 89,
      location: 'East Side',
      specialties: ['Seasonal Fruits', 'Honey'],
      distance: '5.1 miles',
      isOnline: false,
      products: ['Apples', 'Pears', 'Honey', 'Maple Syrup'],
      nextDelivery: 'Friday'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      farmName: 'Meadowbrook Dairy',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 4.9,
      reviewCount: 156,
      location: 'West Side',
      specialties: ['Fresh Dairy', 'Free-range Eggs'],
      distance: '3.7 miles',
      isOnline: true,
      products: ['Milk', 'Cheese', 'Yogurt', 'Eggs'],
      nextDelivery: 'Today'
    },
    {
      id: 4,
      name: 'David Thompson',
      farmName: 'Heritage Grains',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      rating: 4.7,
      reviewCount: 73,
      location: 'South Side',
      specialties: ['Ancient Grains', 'Flour'],
      distance: '8.2 miles',
      isOnline: true,
      products: ['Wheat', 'Rye', 'Oats', 'Flour'],
      nextDelivery: 'Wednesday'
    }
  ]

  const toggleFavorite = (farmerId: number) => {
    setFavoriteFarmers(prev => 
      prev.includes(farmerId) 
        ? prev.filter(id => id !== farmerId)
        : [...prev, farmerId]
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Local Farmers
          </h2>
          <p className="text-xl text-gray-600">
            Meet the amazing farmers in your community who are growing fresh, sustainable produce
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {farmers.map((farmer) => (
            <div key={farmer.id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
              {/* Farmer Image */}
              <div className="relative">
                <img
                  src={farmer.image}
                  alt={farmer.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button
                    onClick={() => toggleFavorite(farmer.id)}
                    className={`p-2 rounded-full transition-colors ${
                      favoriteFarmers.includes(farmer.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-gray-600 hover:bg-red-50'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${
                      favoriteFarmers.includes(farmer.id) ? 'fill-current' : ''
                    }`} />
                  </button>
                  {farmer.isOnline && (
                    <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Online
                    </div>
                  )}
                </div>
              </div>

              {/* Farmer Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{farmer.name}</h3>
                    <p className="text-sm text-gray-600">{farmer.farmName}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{farmer.rating}</span>
                    <span className="text-xs text-gray-500">({farmer.reviewCount})</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{farmer.location} • {farmer.distance}</span>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Specialties:</div>
                  <div className="flex flex-wrap gap-1">
                    {farmer.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Available Products:</div>
                  <div className="text-sm text-gray-800">
                    {farmer.products.slice(0, 3).join(', ')}
                    {farmer.products.length > 3 && ` +${farmer.products.length - 3} more`}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>Next delivery: {farmer.nextDelivery}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                    View Profile
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold">
            View All Farmers
          </button>
        </div>
      </div>
    </section>
  )
}