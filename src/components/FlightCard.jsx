import React from 'react';
import plane from '../assets/Vertical container.png'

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
                        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                        <span className="text-sm text-gray-500">Dhaka</span>
                    </div>
                </div>
                <div className="flex flex-col items-center w-full px-4">
                    <div className="flex items-center w-full">
                        <div className="flex-1 border-t border-dashed border-[#B6BAC3]"></div>
                        <span className="mx-2 text-lg">✈️</span>
                        <div className="flex-1 border-t border-dashed border-[#B6BAC3]"></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">1 Stop</p>
                </div>
                <div class="text-center">
                    <p class="text-2xl font-bold text-[#1f2a5a]">DXB</p>
                    <div class="flex items-center justify-center gap-1 mt-1">
                        <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                        <span class="text-sm text-gray-500">Dubai</span>
                    </div>
                </div>
            </div>
            <div className="my-6 border-t border-gray-200"></div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src={airlineLogo} alt="" />
                    <p className="text-[12px] font-medium text-[#1E2358]">
                        {airline}
                    </p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-[#1E2358]">
                        $345 <span className="font-semibold">/ person</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FlightCard;