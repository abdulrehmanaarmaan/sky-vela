import React from 'react';
import FlightCard from './FlightCard';
import QatarAirwaysLogo from '../assets/Frame 2147235767.png'
import EmiratesLogo from '../assets/Emirates_(airline)-Logo.wine 1.png'
import JazeeraAirwaysLogo from '../assets/Jazeera_Airways-Logo.wine 1.png'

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
        <div className='w-285 pt-24 pb-12 mx-auto'>
            <h1 className='text-[#5B616E]'>Best Deals</h1>
            <span className='text-[32px] text-[#1E2358] font-semibold mt-1 mb-8'>Featured Flights</span>

            <div className='flex gap-3 justify-center'>
                {flights.map(flight => <FlightCard flight={flight} key={flight?.id}></FlightCard>)}
            </div>

        </div>
    );
};

export default BestDeals;