import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import parkIcon from '../../public/parking.91785eb7 1.png'
import wifiIcon from '../../public/gwifi.20ba8188 1.png'
import spaIcon from '../../public/spa.36f5a5be 1.png'
import badgeIcon from '../../public/Path 8071.png'

const HotelCard = ({ hotel }) => {
    const { name, location, image, badge } = hotel

    return (
        <div className="max-w-[366.67px] rounded-xl p-4 bg-[#FFFFFF] shadow-md overflow-hidden border border-gray-100 relative">
            {/* Badge */}
            <div className="absolute top-6.5 left-0 z-1">
                <div className='relative'>
                    <img src={badgeIcon} alt="" />

                    <span className="text-[#1E2358] text-[12px] font-medium px-4 py-1 absolute text-nowrap top-0 -translate-y-1">
                        {badge}
                    </span>
                </div>
            </div>
            {/* Image Section */}
            <div className='relative'>
                <img
                    src={image}
                    alt="Hotel"
                    className="rounded-t-lg object-cover "
                />
                {/* Arrows */}
                <button className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-xl">
                    ❮
                </button>
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-xl">
                    ❯
                </button>
            </div>
            {/* Content */}
            <div className="mt-2.5">
                {/* Title + Rating */}
                <div className="flex items-start justify-between mb-4.5">
                    <div>
                        <h2 className="text-[18px] font-semibold text-[#1f2a5a]">
                            {name}
                        </h2>
                        <div className="flex items-center gap-2 mt-1.5 text-gray-600">
                            <FaMapMarkerAlt className="w-3 h-4 shrink-0" />
                            <span className="text-[#1E2358] font-medium">{location}</span>
                        </div>
                    </div>
                    <div>
                        <div className="text-yellow-400 text-lg">
                            ★★★★
                        </div>
                        <p className="text-[12px] font-medium text-[#1E2358] mt-1">
                            4.8 (3.0K Reviews)
                        </p>
                    </div>
                </div>
                {/* Bottom Info */}
                <div className="flex justify-between">
                    {/* Amenities */}
                    <div className="font-medium text-[#5B616E] text-[12px]">
                        <div className="flex items-center gap-2">
                            <img src={parkIcon} alt="" />
                            <span>Breakfast included</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                            <div className="flex items-center gap-1">
                                <img src={wifiIcon} alt="" />
                                <span>Free Wifi</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <img src={spaIcon} alt="" />
                                <span>Spa</span>
                            </div>
                        </div>
                    </div>
                    {/* Price */}
                    <div className="text-right">
                        <p className="text-xl font-semibold text-[#1E2358]">
                            $345
                        </p>
                        <p className="text-[12px] text-[#5B616E] font-medium mt-1">
                            for 1 Night, per person
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelCard;