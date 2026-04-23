import React from 'react';
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';

const ActivityCard = ({ activity }) => {
    return (
        <div className="max-w-[366.67px] overflow-hidden">
            {/* Image Container */}
            <div className="relative w-full aspect-[734/527] mb-3">
                {/* Main Image */}
                <img
                    src={activity}
                    alt=''
                    className="object-cover"
                />
            </div>
            {/* Rating */}
            <div className="flex items-center mb-1">
                {/* Stars */}
                <div className="flex items-center gap-1">
                    <div className="text-yellow-400 text-lg">
                        ★★★★
                    </div>
                </div>
                <span className="ml-1 font-medium text-[#1E2358] text-[12px]">
                    4.8 (3.0K Reviews)
                </span>
            </div>
            {/* Title */}
            <h3 className="text-[#1E2358] text-[18px] font-semibold leading-tight mb-1">
                Coral Reef Snorkeling Tour
            </h3>
            {/* Location */}
            <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="w-3 h-4 shrink-0" />
                <span className="text-[#1E2358] text-[14px] font-medium">
                    Switzerland
                </span>
            </div>
            {/* Price */}
            <div className="flex items-baseline gap-2 mt-2">
                <span className="text-[#5B616E] text-[12px] font-medium uppercase">
                    FROM
                </span>
                <span className="text-[#1E2358] text-xl font-semibold">
                    $99
                </span>
                <span className="text-[#5B616E] text-[12px] font-medium">
                    /person
                </span>
            </div>
        </div >
    );
};

export default ActivityCard;