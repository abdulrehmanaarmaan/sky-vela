import React from 'react';
import ActivityCard from './ActivityCard';
import activity1 from '../../public/img.png'
import activity2 from '../../public/img (1).png'
import activity3 from '../../public/img (2).png'

const Experiences = () => {

    const activities = [activity1, activity2, activity3]

    return (
        <div className='w-285 pt-12 pb-12 mx-auto'>
            <div className='flex justify-between'>
                <span>
                    <h1 className='text-[#5B616E]'>Experiences</h1>
                    <span className='text-[32px] text-[#1E2358] font-semibold mt-1'>Featured Activities</span>
                </span>

                <span className='text-[#1E2358] tex-[14px] font-semibold'>View All</span>
            </div>
            <div className='flex justify-between mt-8'>
                {activities.map((activity, index) => <ActivityCard activity={activity} key={index} />)}
            </div>
        </div >
    );
};

export default Experiences;