import React from 'react';
import plane from '../../public/Vertical container.png'
import plane2 from '../../public/Vector (2).png'

const FlightCard = ({ flight }) => {
    const { airline, airlineLogo, tags } = flight

    return (
        <div className="w-[366.67px] rounded-xl bg-[#FFFFFF] p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <img src={plane} alt="" className='w-8 h-8' />
                <div className="flex gap-1.5">
                    <span className="px-2 py-1 text-[12px] font-medium bg-[#F0F4FE] text-[#6B93EF] rounded-md">
                        {tags[0]}
                    </span>
                    <span className="px-2 py-1 text-[12px] font-medium bg-[#FFFDE7] text-[#A56B03] rounded-md">
                        {tags[1]}
                    </span>
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className="text-center">
                    <p className="text-2xl font-bold text-[#1f2a5a]">DAC</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                        <span className="text-sm font-medium text-[#5B616E]">Dhaka</span>
                    </div>
                </div>
                <div className="flex flex-col items-center w-full px-4">
                    <div className="flex items-center w-full">
                        <div className='rounded-full bg-[#FDE7C7] h-[14.46px] w-[13.85px] flex justify-center items-center'>
                            <div className='rounded-full bg-[#F79D11] h-[3.94px] w-[3.78px]' />
                        </div>
                        <div className="flex-1 border-t border-dashed border-[#B6BAC3]" />
                        <img src={plane2} alt="" className='h-[16.3px] w-[16.3px]' />
                        <div className="flex-1 border-t border-dashed border-[#B6BAC3]" />
                        <div className='rounded-full bg-[#C3E9F7] h-[14.46px] w-[13.85px] flex justify-center items-center'>
                            <div className='rounded-full bg-[#03A3DF] h-[3.94px] w-[3.78px]' />
                        </div>
                    </div>
                    <p className="text-[12px] font-semibold text-[#1E2358] mt-1">1 Stop</p>
                </div>
                <div class="text-center">
                    <p class="text-2xl font-bold text-[#1f2a5a]">DXB</p>
                    <div class="flex items-center justify-center gap-1 mt-1">
                        <span class="text-sm font-medium text-[#5B616E]">Dubai</span>
                    </div>
                </div>
            </div>
            <div className="my-6 border-t border-[#D8DBDF]"></div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                    <img src={airlineLogo} alt="" />
                    <p className="text-[12px] font-medium text-[#1E2358]">
                        <span>
                            {airline.includes(" ") ? airline.slice(0, airline.indexOf(" ")) : airline}
                        </span>
                        <br />
                        <span>
                            {airline.includes(" ") ? airline.slice(airline.indexOf(" "), airline.length) : ''}
                        </span>
                    </p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-[#1E2358]">
                        $345 <span className="font-semibold">/ person</span>
                    </p>
                </div>
            </div>
        </div >
    );
};

export default FlightCard;