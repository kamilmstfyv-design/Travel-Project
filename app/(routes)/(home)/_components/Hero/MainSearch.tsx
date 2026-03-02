'use client'
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useRouter } from "next/navigation";
import { useState } from "react";
const MainSearch = () => {
    const router = useRouter();
    const [selectedSearchs, setSelectedSearchs] = useState({
        location: '',
        activity: '',
        duration: '',
        price: '',
    })
    const handleChange = (key: string, value: string) => {
        setSelectedSearchs((prev) => ({ ...prev, [key]: value }));
    };
    const handleSearch = () => {
        const query = new URLSearchParams(selectedSearchs).toString();
        router.push(`/search?${query}`);
    };



    return (
        <div className='relative z-50 w-full mt-8 md:mt-12 lg:mt-16 px-4 md:px-8'>
            <div className='bg-white shadow-lg py-10 px-2 
      lg:px-24 rounded-md lg:rounded-full flex flex-col md:flex-row
       items-center justify-between p-4 gap-3'>
                <Select value={selectedSearchs.location} onValueChange={(value) => handleChange('location', value)}
                >
                    <SelectTrigger className="w-full py-6">
                        <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="paris">Paris</SelectItem>
                            <SelectItem value="new-york">New York</SelectItem>
                            <SelectItem value="tokyo">Tokyo</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select value={selectedSearchs.activity} onValueChange={(value) => handleChange('activity', value)}>
                    <SelectTrigger className="w-full py-6">
                        <SelectValue placeholder="Activity" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="hiking">Hiking</SelectItem>
                            <SelectItem value="swimming">Swimming</SelectItem>
                            <SelectItem value="sightseeing">Sightseeing</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select value={selectedSearchs.duration} onValueChange={(value) => handleChange('duration', value)}>
                    <SelectTrigger className="w-full py-6">
                        <SelectValue placeholder="Duration" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="0-8">0 Days - 8 Days</SelectItem>
                            <SelectItem value="8-15">8 Days - 15 Days</SelectItem>
                            <SelectItem value="15+">15+ Days</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select value={selectedSearchs.price} onValueChange={(value) => handleChange('price', value)}>
                    <SelectTrigger className="w-full py-6">
                        <SelectValue placeholder="Price" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="$250 - $900">$250 - $900</SelectItem>
                            <SelectItem value="$900 - $1500">$900 - $1500</SelectItem>
                            <SelectItem value="$1500+">$1500+</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>

                <Button
                    onClick={handleSearch}
                    variant='default' className='bg-orange-500 text-white hover:bg-orange-600 py-6 px-10 rounded-full'>Search</Button>
            </div>

        </div>
    )
}

export default MainSearch