import React from 'react';
import FlightCard from './FlightCard';
import QatarAirwaysLogo from '../../public/Frame 2147235767.png'
import EmiratesLogo from '../../public/Emirates_(airline)-Logo.wine 1.png'
import JazeeraAirwaysLogo from '../../public/Jazeera_Airways-Logo.wine 1.png'

const BestDeals = () => {

    const flights = [
        {
            id: 1,
            airline: "Qatar Airways",
            airlineLogo: QatarAirwaysLogo, // put in public folder
            tags: ["Best", "Cheapest"]
        },
        {
            id: 2,
            airline: "Emirates",
            airlineLogo: EmiratesLogo,
            tags: ["Bundle", "Save Deal"]
        },
        {
            id: 3,
            airline: "Jazeera Airways",
            airlineLogo: JazeeraAirwaysLogo,
            tags: ["Best", "Cheapest"]
        }
    ];

    return (
        <div className='max-w-289 pt-24 pb-12 mx-auto px-4'>
            <div className='flex flex-col md:flex-row justify-center md:justify-between text-center md:text-left'>
                <span>
                    <h1 className='text-[#5B616E]'>Best Deals</h1>
                    <span className='text-[32px] text-[#1E2358] font-semibold mt-1'>Featured Flights</span>
                </span>

                <span className='text-[#1E2358] tex-[14px] font-semibold'>View All</span>
            </div>
            <div className='flex flex-wrap md:flex-row gap-3 mt-8 justify-center md:justify-start'>
                {flights.map(flight => <FlightCard flight={flight} key={flight?.id} />)}
            </div>
        </div>
    );
};

export default BestDeals;