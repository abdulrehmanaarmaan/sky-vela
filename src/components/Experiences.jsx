import React from 'react';
import ActivityCard from './ActivityCard';
import activity1 from '../../public/img.png'
import activity2 from '../../public/img (1).png'
import activity3 from '../../public/img (2).png'

const Experiences = () => {

    const activities = [activity1, activity2, activity3]

    return (
        <div className='max-w-289 pt-12 pb-12 mx-auto px-4'>
            <div className='flex justify-between flex-col md:flex-row md:justify-between text-center md:text-left'>
                <span>
                    <h1 className='text-[#5B616E]'>Experiences</h1>
                    <span className='text-[32px] text-[#1E2358] font-semibold mt-1'>Featured Activities</span>
                </span>

                <span className='text-[#1E2358] tex-[14px] font-semibold'>View All</span>
            </div>
            <div className='flex gap-3 mt-8 flex-wrap justify-center md:justify-start w-fit mx-auto'>
                {activities.map((activity, index) => <ActivityCard activity={activity} key={index} />)}
            </div>
        </div >
    );
};

export default Experiences;