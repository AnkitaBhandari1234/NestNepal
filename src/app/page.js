import About from '@/PageComponent/Home/About'
import Brands from '@/PageComponent/Home/Brands'
import FAQ from '@/PageComponent/Home/FAQ'
import HeroSection from '@/PageComponent/Home/HeroSection'
import NewsLetter from '@/PageComponent/Home/NewsLetter'
import Platform from '@/PageComponent/Home/Platform'
import Solutions from '@/PageComponent/Home/Solutions'
import React from 'react'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <About/>
      <Platform/>
      <Solutions/>
      <Brands/>
      <FAQ/>
      <NewsLetter/>
    </div>
  )
}

export default Home