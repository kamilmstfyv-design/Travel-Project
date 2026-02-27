import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
const MainSearch = () => {
    return (
        <div className='relative z-50 w-full mt-8 md:mt-12 lg:mt-16 px-4 md:px-8'>
            <div className='bg-white shadow-lg py-10 px-2 
      lg:px-24 rounded-md lg:rounded-full flex flex-col md:flex-row
       items-center justify-between p-4 gap-3'>
                <Select>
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
                <Select>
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
                <Select>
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
                <Select>
                    <SelectTrigger className="w-full py-6">
                        <SelectValue placeholder="How many days" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="0-8">0 Days - 8 Days</SelectItem>
                            <SelectItem value="8-15">8 Days - 15 Days</SelectItem>
                            <SelectItem value="15+">15+ Days</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select>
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

                <Button variant='default' className='bg-orange-500 text-white hover:bg-orange-600 py-6 px-10 rounded-full'>Search</Button>
            </div>

        </div>
    )
}

export default MainSearch