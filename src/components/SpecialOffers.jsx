import React from 'react';
import offer1 from '../../public/Promotional Offers.png'
import offer2 from '../../public/Card 2.png'
import offer3 from '../../public/Card 3.png'

const SpecialOffers = () => {

    const offers = [offer1, offer2, offer3]
    return (
        <div className='w-285 pt-12 pb-24 mx-auto'>

            <h1 className='text-[#5B616E]'>Special Offers</h1>
            <span className='text-[32px] text-[#1E2358] font-semibold mt-1'>Promotional Offers</span>

            <div className='flex justify-between mt-8'>
                {offers.map((offer, index) => <img src={offer} key={index} className='w-[366.67px]' />)}
            </div>
        </div >
    );
};

export default SpecialOffers;