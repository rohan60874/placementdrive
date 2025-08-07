import Hero from '@/Components/Home/hero'
import Navbar from '@/Components/Home/nav'
import RecentPlacements from '@/Components/Home/recentplacement'
import WhatsAppWidget from '@/Components/Whatshapp/whatshapp'
import React from 'react'

const Page = () => {
  return (
    <div>
    <Navbar/> 
    <RecentPlacements/> 
    <Hero/>
    <WhatsAppWidget/>
    </div>
  )
}

export default Page
