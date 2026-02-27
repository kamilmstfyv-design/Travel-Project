'use client'

import { Button } from "@/components/ui/button"
import { slides } from "@/constans"
import { useState } from "react"
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay } from 'swiper/modules';
import Image from "next/image";
import MainSearch from "./MainSearch";

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    return (
        <div className="relative bg-[image:var(--hero-bg-image)] bg-cover bg-center bg-cover bg-center py-16">
            <div className="container mx-auto px-4 flex flex-col">
                <div className="flex flex-col md:flex-row items-center">
                    {/* Left Side */}
                    <div className="lg:w-1/2 space-y-6 text-center lg:text-left px-6 transition-allduration-500 ">
                        <h4 className="text-orange-500 text-sm font-medium uppercase tracking-widest">Lets Go Now</h4>
                        <h1 className="text-4xl font-bold">{slides[currentSlide].title}</h1>
                        <p>{slides[currentSlide].description}</p>
                        <Button className="bg-orange-500 text-white px-6 py-2 font-semibold rounded shadow-md hover:bg-orange-600">{slides[currentSlide].buttonText}</Button>
                    </div>
                    {/* Right Side */}
                    <div className="lg:w-1/2 relative mt-12 lg:mt-0 w-full" >
                        <Swiper
                            spaceBetween={30}
                            centeredSlides={true}
                            autoplay={{
                                delay: 3500,
                                disableOnInteraction: false,
                            }}
                            modules={[Autoplay]}
                            loop={true}
                            className="mySwiper"
                            onSlideChange={(swipper) => setCurrentSlide(swipper.realIndex)}
                        >
                            {slides.map((slide, index) => (
                                <SwiperSlide key={index}>
                                    <Image src={slide.image} alt={slide.title} width={1000} height={1000} />
                                </SwiperSlide>
                            ))}

                        </Swiper>
                    </div>
                </div>
                <MainSearch />
            </div>


        </div>
    )
}

export default Hero