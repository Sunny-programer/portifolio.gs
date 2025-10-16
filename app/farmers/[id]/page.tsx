'use client'

import { useState } from 'react'
import { Star, MapPin, Calendar, MessageCircle, Heart, Share2, Phone, Mail, Clock, Truck, Shield, Award } from 'lucide-react'
import Image from 'next/image'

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
  products: Product[]
  nextDelivery: string
  description: string
  established: string
  certifications: string[]
  about: string
  deliveryZones: string[]
  contactInfo: {
    phone: string
    email: string
    website: string
  }
  hours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
}

interface Product {
  id: number
  name: string
  category: string
  price: number
  unit: string
  availability: string
  image: string
  description: string
  isOrganic: boolean
  isSeasonal: boolean
}

export default function FarmerProfile({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('products')
  const [favoriteProducts, setFavoriteProducts] = useState<number[]>([])

  // Mock farmer data - in real app, this would come from API
  const farmer: Farmer = {
    id: 1,
    name: 'Sarah Johnson',
    farmName: 'Green Valley Farm',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 4.9,
    reviewCount: 127,
    location: 'North Side',
    specialties: ['Organic Vegetables', 'Fresh Herbs'],
    distance: '2.3 miles',
    isOnline: true,
    nextDelivery: 'Tomorrow',
    description: 'Family-owned organic farm specializing in sustainable agriculture and fresh produce.',
    established: '2015',
    certifications: ['USDA Organic', 'Non-GMO Project'],
    about: 'Green Valley Farm has been a family tradition for over 8 years. We believe in sustainable farming practices that respect the land and produce the highest quality organic vegetables and herbs. Our farm is located on 50 acres of fertile land where we grow over 40 different varieties of vegetables and herbs throughout the year.',
    deliveryZones: ['North Side', 'Downtown', 'East Side'],
    contactInfo: {
      phone: '(555) 123-4567',
      email: 'sarah@greenvalleyfarm.com',
      website: 'www.greenvalleyfarm.com'
    },
    hours: {
      monday: '8:00 AM - 6:00 PM',
      tuesday: '8:00 AM - 6:00 PM',
      wednesday: '8:00 AM - 6:00 PM',
      thursday: '8:00 AM - 6:00 PM',
      friday: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 4:00 PM',
      sunday: 'Closed'
    },
    products: [
      {
        id: 1,
        name: 'Organic Tomatoes',
        category: 'Vegetables',
        price: 4.50,
        unit: 'per lb',
        availability: 'In Stock',
        image: 'https://images.unsplash.com/photo-1546470427-5c2d2c0d2b4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        description: 'Fresh, vine-ripened organic tomatoes perfect for salads and cooking.',
        isOrganic: true,
        isSeasonal: false
      },
      {
        id: 2,
        name: 'Fresh Basil',
        category: 'Herbs',
        price: 2.00,
        unit: 'per bunch',
        availability: 'In Stock',
        image: 'https://images.unsplash.com/photo-1615485925440-7634a4b0a0a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        description: 'Aromatic fresh basil perfect for pesto and Italian dishes.',
        isOrganic: true,
        isSeasonal: true
      },
      {
        id: 3,
        name: 'Mixed Lettuce',
        category: 'Vegetables',
        price: 3.00,
        unit: 'per head',
        availability: 'Limited',
        image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        description: 'Crisp, fresh mixed lettuce varieties for perfect salads.',
        isOrganic: true,
        isSeasonal: false
      },
      {
        id: 4,
        name: 'Carrots',
        category: 'Vegetables',
        price: 2.50,
        unit: 'per lb',
        availability: 'In Stock',
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da35?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        description: 'Sweet, crunchy organic carrots perfect for snacking and cooking.',
        isOrganic: true,
        isSeasonal: false
      }
    ]
  }

  const toggleFavorite = (productId: number) => {
    setFavoriteProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const tabs = [
    { id: 'products', label: 'Products', count: farmer.products.length },
    { id: 'about', label: 'About', count: null },
    { id: 'reviews', label: 'Reviews', count: farmer.reviewCount },
    { id: 'delivery', label: 'Delivery', count: null }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Farmer Image */}
            <div className="flex-shrink-0">
              <img
                src={farmer.image}
                alt={farmer.name}
                className="w-32 h-32 rounded-full object-cover"
              />
            </div>

            {/* Farmer Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{farmer.farmName}</h1>
                  <p className="text-lg text-gray-600">by {farmer.name}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-6 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="text-lg font-semibold">{farmer.rating}</span>
                  <span className="text-gray-500">({farmer.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>{farmer.location} • {farmer.distance}</span>
                </div>
                {farmer.isOnline && (
                  <div className="flex items-center text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm">Online now</span>
                  </div>
                )}
              </div>

              <p className="text-gray-700 mb-4">{farmer.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {farmer.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              <div className="flex space-x-4">
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  <MessageCircle className="h-4 w-4 inline mr-2" />
                  Message Farmer
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  <Phone className="h-4 w-4 inline mr-2" />
                  Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-lg mb-6">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                      {tab.count && (
                        <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                          {tab.count}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Products Tab */}
                {activeTab === 'products' && (
                  <div className="grid md:grid-cols-2 gap-6">
                    {farmer.products.map((product) => (
                      <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start space-x-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-gray-900">{product.name}</h3>
                              <button
                                onClick={() => toggleFavorite(product.id)}
                                className={`p-1 ${
                                  favoriteProducts.includes(product.id)
                                    ? 'text-red-500'
                                    : 'text-gray-400 hover:text-red-500'
                                }`}
                              >
                                <Heart className={`h-4 w-4 ${
                                  favoriteProducts.includes(product.id) ? 'fill-current' : ''
                                }`} />
                              </button>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-lg font-bold text-primary-600">
                                ${product.price}/{product.unit}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                product.availability === 'In Stock'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {product.availability}
                              </span>
                            </div>
                            <div className="flex space-x-1">
                              {product.isOrganic && (
                                <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                                  Organic
                                </span>
                              )}
                              {product.isSeasonal && (
                                <span className="text-xs px-2 py-1 bg-orange-100 text-orange-800 rounded-full">
                                  Seasonal
                                </span>
                              )}
                            </div>
                            <button className="w-full mt-3 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* About Tab */}
                {activeTab === 'about' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">About the Farm</h3>
                      <p className="text-gray-700 leading-relaxed">{farmer.about}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h3>
                      <div className="flex flex-wrap gap-2">
                        {farmer.certifications.map((cert, index) => (
                          <div key={index} className="flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-800 rounded-lg">
                            <Award className="h-4 w-4" />
                            <span className="text-sm font-medium">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Farm Hours</h3>
                      <div className="grid md:grid-cols-2 gap-2">
                        {Object.entries(farmer.hours).map(([day, hours]) => (
                          <div key={day} className="flex justify-between py-2 border-b border-gray-100">
                            <span className="font-medium capitalize">{day}</span>
                            <span className="text-gray-600">{hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 mb-2">{farmer.rating}</div>
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-600">Based on {farmer.reviewCount} reviews</p>
                    </div>

                    {/* Mock reviews */}
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                            <div>
                              <div className="font-medium text-gray-900">Customer {i}</div>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, j) => (
                                  <Star key={j} className="h-4 w-4 text-yellow-500 fill-current" />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700">
                            Excellent quality produce! The vegetables are always fresh and the farmer is very responsive to messages.
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Delivery Tab */}
                {activeTab === 'delivery' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Delivery Zones</h3>
                      <div className="flex flex-wrap gap-2">
                        {farmer.deliveryZones.map((zone, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                            {zone}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Next Delivery</h3>
                      <div className="flex items-center space-x-2 text-lg">
                        <Calendar className="h-5 w-5 text-primary-600" />
                        <span>{farmer.nextDelivery}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Delivery Information</h3>
                      <div className="space-y-2 text-gray-700">
                        <p>• Free delivery for orders over $50</p>
                        <p>• Delivery fee: $5 for orders under $50</p>
                        <p>• Same-day delivery available for orders placed before 2 PM</p>
                        <p>• Contact farmer for custom delivery arrangements</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{farmer.contactInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{farmer.contactInfo.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">Verified Farmer</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Farm Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Established</span>
                  <span className="font-medium">{farmer.established}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Products</span>
                  <span className="font-medium">{farmer.products.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-medium">{farmer.rating}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reviews</span>
                  <span className="font-medium">{farmer.reviewCount}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                  <MessageCircle className="h-4 w-4 inline mr-2" />
                  Start Conversation
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  <Truck className="h-4 w-4 inline mr-2" />
                  View Delivery Options
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  <Heart className="h-4 w-4 inline mr-2" />
                  Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}