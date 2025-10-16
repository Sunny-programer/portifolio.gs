'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import FeaturedFarmers from '@/components/FeaturedFarmers'
import SearchSection from '@/components/SearchSection'
import HowItWorks from '@/components/HowItWorks'
import Testimonials from '@/components/Testimonials'
import MapSection from '@/components/MapSection'
import Stats from '@/components/Stats'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Hero />
      <Stats />
      <SearchSection />
      <FeaturedFarmers />
      <HowItWorks />
      <MapSection />
      <Testimonials />
    </div>
  )
}