import React from 'react';
import navIcon from '../../public/03E4929F-6E97-4BEF-B565-DFC5E640D2D1 2.png';
import leftArrow from '../../public/arrow-left-02.png';
import flag from '../../public/Flag.png'
import arrowDown from '../../public/Arrow-down.png'

const Navbar = () => {

    const navLinks = ['Flights', 'Hotels', 'Packages', 'Activities', 'Transfers'];

    return (
        <nav className='px-4 lg:px-37.5 pt-2.5 pb-4 flex items-center justify-between'>
            <img src={navIcon} alt="" className='w-26.75 h-[36.29px] lg:w-40 lg:h-13.5' />
            <div className='items-center gap-8.75 hidden lg:flex'>
                {navLinks.map(navLink =>
                    <a className='text-[#1E2358] font-medium'>{navLink}</a>)}
            </div>
            <div className='flex items-center'>
                <span className='hidden lg:flex items-center'>
                    <img src={flag} alt="" className='h-7 w-7' />
                    <span className='ml-2 mr-1 text-[14px] text-[#5B616E] font-medium'>ENG</span>
                    <img src={arrowDown} alt="" className='h-4 w-4' />
                </span>
                <button className='ml-4 mr-3 py-2 px-4 flex items-center gap-1 bg-[#1E2358] rounded-lg'> <span className='text-[#FFFFFF] font-semibold'>Sign In</span>
                    <img src={leftArrow} className='h-5' />
                </button>
                <button className='w-10 h-10 bg-[#FDCC02] rounded-lg py-4 px-3'>
                    <div className='w-4 h-2 border-y-3 border-[#1E2358] bg-[#FDCC02]' />
                </button>
            </div>
        </nav >
    );
};

export default Navbar;