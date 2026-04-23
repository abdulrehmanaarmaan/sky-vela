import React from 'react';
import offer1 from '../../public/Promotional Offers.png'
import offer2 from '../../public/Card 2.png'
import offer3 from '../../public/Card 3.png'

const SpecialOffers = () => {

    const offers = [offer1, offer2, offer3]
    return (
        <div className='max-w-289 pt-12 pb-12 mx-auto px-4'>
            <span className='md:text-left text-center'>
                <h1 className='text-[#5B616E]'>Special Offers</h1>
                <h2 className='text-[32px] text-[#1E2358] font-semibold mt-1'>Promotional Offers</h2>
            </span>
            <div className='flex flex-wrap gap-3 mt-8 md:justify-start justify-center w-full mx-auto'>
                {offers.map((offer, index) => <img src={offer} key={index} className='w-[366.67px]' />)}
            </div>
        </div >
    );
};

export default SpecialOffers;