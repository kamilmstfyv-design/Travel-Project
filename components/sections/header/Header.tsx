'use client'
import { Facebook, Instagram, Menu, MessageCircle, Phone, Search, Twitter, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import MobileMenu from './MobileMenu'
import SearchArea from './SearchArea'
import { usePathname } from 'next/navigation'

const Header = () => {

  const pathname = usePathname()
  const socials = [
    { href: '#', icon: <Facebook size={16} /> },
    { href: '#', icon: <Instagram size={16} /> },
    { href: '#', icon: <Twitter size={16} /> },
  ]
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/hotels', label: 'Hotels' },
    { href: '/rent-a-car', label: 'Rent a car' },
    { href: '/trips', label: 'Trips' },
  ]
  return (
    <header className='bg-black text-white'>
      {/* Top bar */}
      <div className='flex container items-center mx-auto justify-center gap-2 md:justify-between px-4 py-2 text-sm'>
        <div className="flex items-center gap-2">
          <div className="bg-white p-2 rounded-full">
            <MessageCircle size={16} className='text-orange-500' />
          </div>
          <span className='text-white'>kamil.mstfyv@gmail.com</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-white p-2 rounded-full">
            <Phone size={16} className='text-orange-500' />
          </div>
          <span className='text-white'>+994 55 512 01 57</span>
        </div>

        <div className=" items-center gap-5 hidden md:flex">
          {socials.map((social, index) => (
            <Link href={social.href} key={index} className='text-white hover:text-orange-500 transition-colors'>
              {social.icon}
            </Link>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <div className='bg-white text-black h-28 shadow flex items-center '>
        <div className='container mx-auto px-4 flex items-center justify-between'>
          <Link href="/">
            <Image

              src="/logo.png"
              alt="logo"
              width={210}
              height={50}
              className='w-36 h-auto lg:w-52'
            />
          </Link>
          <nav className='hidden md:flex items-center gap-5 font-semibold text-lg'>
            {navItems.map((item, index) => (
              <Link href={item.href} key={index} className={`text-black hover:text-orange-500 transition-colors ${pathname === item.href && 'text-orange-500'}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className='flex items-center gap-4 '>
            <SearchArea />

            <div className='bg-gray-100 p-3 rounded-full hover:bg-orange-500 transition-colors cursor-pointer'>
              <User size={16} />
            </div>
            <MobileMenu />
          </div>
        </div>
      </div>

    </header >
  )
}

export default Header