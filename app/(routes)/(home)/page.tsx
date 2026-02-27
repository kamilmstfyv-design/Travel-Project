import ResentProduct from '@/components/recent/ResentProduct'
import React from 'react'
import Hero from './_components/Hero/Hero'
import SectionOne from './_components/Section/SectionOne'
import SectionTwo from './_components/Section/SectionTwo'

const Home = () => {
  return (
    <div>
      <Hero />
      <SectionOne />
      <SectionTwo />

      <ResentProduct />

      <div className='min-h-30'></div>
    </div>
  )
}

export default Home