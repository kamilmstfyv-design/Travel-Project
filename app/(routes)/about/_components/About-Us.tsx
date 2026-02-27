import { Button } from '@/components/ui/button'
import React from 'react'

const AboutUs = () => {
    return (
        <div className='bg-orange-100 '>
            <div className="mx-auto container text-center py-16 px-6  lg:px-28">
                <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold text-blue-600 mb-4 uppercase'>Welcome to trendy travel </h2>
                <div className='flex justify-center items-center mb-6'>
                    <hr className='border-gray-300 w-1/5' />
                    <span className='mx-3 text-gray-400 text-xl'>&#128064;</span>
                    <hr className='border-gray-300 w-1/5' />
                </div>
                <p className='text-gray-600 text-lg mb-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo rem ullam unde quos. Magni ullam temporibus eius cumque! Qui dolorum reprehenderit hic porro laborum deserunt quam sit esse, consequuntur libero blanditiis facere enim dicta quisquam! Similique vitae debitis minima accusamus, id dolorem inventore dicta quibusdam velit tenetur reprehenderit! Provident, voluptates.</p>
                <p className='text-gray-600 text-lg mb-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo rem ullam unde quos. Magni ullam temporibus eius cumque! Qui dolorum reprehenderit hic porro laborum deserunt quam sit esse, consequuntur libero blanditiis facere enim dicta quisquam! Similique vitae debitis minima accusamus, id dolorem inventore dicta quibusdam velit tenetur reprehenderit! Provident, voluptates.</p>
                <div className='flex justify-center items-center gap-4'>
                    <Button variant='outline' className='bg-orange-500 text-white hover:bg-orange-600'>Detail</Button>
                    <Button variant='outline' className='bg-orange-500 text-white hover:bg-orange-600'>Browse</Button>
                </div>
            </div>
        </div>
    )
}

export default AboutUs