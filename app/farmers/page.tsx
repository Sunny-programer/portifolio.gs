'use client'

import { useState } from 'react'
import { Search, Filter, MapPin, Star, Calendar, MessageCircle } from 'lucide-react'
import Link from 'next/link'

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
  description: string
  established: string
  certifications: string[]
}

export default function FarmersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [sortBy, setSortBy] = useState('rating')
  const [showFilters, setShowFilters] = useState(false)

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
      products: ['Tomatoes', 'Lettuce', 'Basil', 'Carrots', 'Spinach'],
      nextDelivery: 'Tomorrow',
      description: 'Family-owned organic farm specializing in sustainable agriculture and fresh produce.',
      established: '2015',
      certifications: ['USDA Organic', 'Non-GMO Project']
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
      products: ['Apples', 'Pears', 'Honey', 'Maple Syrup', 'Cherries'],
      nextDelivery: 'Friday',
      description: 'Third-generation orchard producing premium fruits and natural honey products.',
      established: '1987',
      certifications: ['Local Food', 'Sustainable Agriculture']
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
      products: ['Milk', 'Cheese', 'Yogurt', 'Eggs', 'Butter'],
      nextDelivery: 'Today',
      description: 'Small-scale dairy farm committed to ethical animal husbandry and fresh dairy products.',
      established: '2010',
      certifications: ['Animal Welfare Approved', 'Grass-fed']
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
      products: ['Wheat', 'Rye', 'Oats', 'Flour', 'Bread'],
      nextDelivery: 'Wednesday',
      description: 'Specializing in heritage grain varieties and traditional milling techniques.',
      established: '2012',
      certifications: ['Heritage Grain', 'Stone-ground']
    }
  ]

  const categories = [
    'All Categories',
    'Vegetables',
    'Fruits',
    'Dairy',
    'Grains',
    'Herbs & Spices',
    'Organic',
    'Seasonal'
  ]

  const locations = [
    'All Locations',
    'North Side',
    'South Side',
    'East Side',
    'West Side',
    'Downtown',
    'Suburbs'
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search logic
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Local Farmers</h1>
          <p className="text-gray-600">Discover amazing farmers in your community</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Search Bar */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search farmers, farms, or products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                Search
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </button>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="rating">Sort by Rating</option>
                <option value="distance">Sort by Distance</option>
                <option value="name">Sort by Name</option>
                <option value="reviews">Sort by Reviews</option>
              </select>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="border-t pt-4 space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating (Minimum)
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>Any Rating</option>
                      <option>4.0+ Stars</option>
                      <option>4.5+ Stars</option>
                      <option>4.8+ Stars</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Distance
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>Any Distance</option>
                      <option>Within 5 miles</option>
                      <option>Within 10 miles</option>
                      <option>Within 25 miles</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Certifications
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>Any Certification</option>
                      <option>USDA Organic</option>
                      <option>Non-GMO</option>
                      <option>Local Food</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Farmers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    <h3 className="text-lg font-semibold text-gray-900">{farmer.farmName}</h3>
                    <p className="text-sm text-gray-600">by {farmer.name}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{farmer.rating}</span>
                    <span className="text-xs text-gray-500">({farmer.reviewCount})</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {farmer.description}
                </p>

                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{farmer.location} • {farmer.distance}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>Next delivery: {farmer.nextDelivery}</span>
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

                <div className="flex space-x-2">
                  <Link
                    href={`/farmers/${farmer.id}`}
                    className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium text-center"
                  >
                    View Profile
                  </Link>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold">
            Load More Farmers
          </button>
        </div>
      </div>
    </div>
  )
}