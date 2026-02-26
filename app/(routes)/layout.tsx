import Header from '@/components/sections/header/Header'
import Footer from '@/components/sections/footer/Footer'
import React from 'react'

const RoutesLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      <main className='min-h-screen'>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default RoutesLayout