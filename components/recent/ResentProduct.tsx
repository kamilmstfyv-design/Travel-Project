"use client"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { packages } from "@/constans"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { Clock, MapPin } from "lucide-react"
import { Button } from "../ui/button"
const ResentProduct = () => {
    return (
        <div className="container mx-auto px-4 pb-16">
            <Carousel opts={{
                align: "start",
                loop: true,
            }}
                plugins={[
                    Autoplay({
                        delay: 2000,
                    }),
                ]}>
                <CarouselContent>
                    {packages.map((pkg, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                            <div className="p-3">
                                <Card className="shadow-lg h-120">
                                    <CardHeader className="p-0">
                                        <div className="relative">
                                            <Image src={pkg.image} alt={pkg.title} width={500} height={500} className="w-full  object-cover h-48 rounded-t-lg" />
                                            {pkg.discount && (
                                                <div className="absolute top-0 right-0 bg-orange-500 text-white px-2 py-1 rounded-bl-lg">
                                                    {pkg.discount}
                                                </div>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardTitle>{pkg.title}</CardTitle>
                                        <CardDescription className="flex items-center gap-2 text-sm text-gray-500 mb-2 mt-2">
                                            <MapPin size={16} />
                                            {pkg.location}
                                        </CardDescription>
                                        <CardDescription className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                            <Clock size={16} />
                                            {pkg.duration}
                                        </CardDescription>
                                        <div className="flex items-center gap-2">
                                            {pkg.oldPrice && (
                                                <p className="line-through text-red-500 text-base font-bold">{pkg.oldPrice}</p>
                                            )}
                                            <p className="text-base font-bold">{pkg.price}</p>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button className="w-full bg-orange-500 text-white hover:bg-orange-600">View Details</Button>
                                    </CardFooter>
                                </Card>

                            </div>
                        </CarouselItem>
                    ))}

                </CarouselContent>
                <CarouselPrevious className='left-0' />
                <CarouselNext className='right-0' />
            </Carousel>
        </div>
    )
}

export default ResentProduct