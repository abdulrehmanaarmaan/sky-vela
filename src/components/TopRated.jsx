import React from 'react';
import HotelCard from './HotelCard';
import hotel1 from '../../public/the-anam-XA6vchunFJk-unsplash 1 (2).png'
import hotel2 from '../../public/the-anam-XA6vchunFJk-unsplash 1.png'
import hotel3 from '../../public/the-anam-XA6vchunFJk-unsplash 1 (1).png'

const TopRated = () => {
    const hotels = [
        {
            id: 1,
            name: "Grand Switzerland",
            location: "Switzerland",
            image: hotel1,
            badge: "Lowest Price"
        },
        {
            id: 2,
            name: "Tiny House Dreich...",
            location: "Germany, Trier",
            image: hotel2,
            badge: "20% Offers"
        },
        {
            id: 3,
            name: "Grand Switzerland",
            location: "Switzerland",
            image: hotel3,
            badge: "Best buy for"
        }
    ]

    return (
        <div className='w-285 pt-12 pb-12 mx-auto'>

            <div className='flex justify-between'>
                <span>
                    <h1 className='text-[#5B616E]'>Top Rated</h1>
                    <span className='text-[32px] text-[#1E2358] font-semibold mt-1'>Popular Hotels</span>
                </span>
                <span className='text-[#1E2358] tex-[14px] font-semibold'>View All</span>
            </div>

            <div className='flex gap-5 mt-8'>
                {hotels.map(hotel => <HotelCard hotel={hotel} key={hotel?.id} />)}
            </div>
        </div>
    );
};

export default TopRated;