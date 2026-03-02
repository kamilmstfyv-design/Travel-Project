'use client'

import { useSearchParams } from "next/navigation";

const Search = () => {
    const searchParams = useSearchParams();
    const location = searchParams.get('location');
    const activity = searchParams.get('activity');
    const duration = searchParams.get('duration');
    const price = searchParams.get('price');
    return (
        <div>
            <h1> Location: {location || 'No location selected'}</h1>
            <h1> Activity: {activity || 'No activity selected'}</h1>
            <h1> Duration: {duration || 'No duration selected'}</h1>
            <h1> Price: {price || 'No price selected'}</h1>
        </div>
    )
}

export default Search