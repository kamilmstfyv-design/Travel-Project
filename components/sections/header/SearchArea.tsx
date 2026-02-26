import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogOverlay,
} from "@/components/ui/dialog"
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
const SearchArea = () => {
    return (
        <Dialog>
            <DialogTrigger>
                <div className='bg-gray-100 p-3 rounded-full hover:bg-orange-500 transition-colors cursor-pointer'>
                    <Search size={16} />
                </div>
            </DialogTrigger>
            <DialogOverlay className='bg-black/95' />
            <DialogContent className='bg-transparent border-none shadow-none'>
                <DialogHeader>
                    <DialogTitle></DialogTitle>
                    <div className='mt-8 flex flex-row items-center gap-2 justify-center'>
                        <Input placeholder='Search...' className='w-full max-w-md placeholder:text-white text-white' />
                        <Button variant='outline' className='bg-orange-500 text-white hover:bg-orange-600'>
                            <Search size={16} />
                        </Button>
                    </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default SearchArea