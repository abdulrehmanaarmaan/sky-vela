import React from 'react';
import footerIcon from '../../public/34BFCD93-FAB0-4428-89F7-A329B4417E70 2.png'

const Footer = () => {

    const languages = ['English', 'বাংলা', 'Français', 'عربي'];

    const currencies = ['USD', 'EUR', 'GBP', 'BDT', 'AED'];

    const exploreOptions = ['Flights', 'Hotels', 'Activities & Tours', 'Flight + Hotel', 'Airport Transfers'];

    const companyOptions = ['About Us', 'Blog', 'Gallery', 'Contact Us', 'Help Center'];

    const legalOptions = ['Terms & Conditions', 'Privacy Policy'];

    const socialLinks = ['Facebook', 'Linkedin', 'Twitter', 'Instagram'];

    return (
        <footer className='pt-24 pb-12 bg-[#1E2358] text-[#FFFFFF]'>
            <div className='w-285 mx-auto mb-12'>
                <div className='flex gap-43.25 mb-12'>
                    <span className=''>
                        <img src={footerIcon} alt="" className='mb-[28.99px]' />

                        <span className='font-semibold w-76.5'>Your smart travel companion for flights, hotels, activities and more — across the globe.</span>

                        <h1 className='text-[#D8DBDF] mt-8 mb-2.5'>Language</h1>
                        <span className='flex gap-2.5 mb-8'>
                            {languages.map(language => <span className='py-2 px-5 rounded-lg bg-[#272D70]'>{language}</span>)}
                        </span>

                        <h1 className='text-[#D8DBDF] mb-2.5'>Currency</h1>
                        <span className='flex gap-2.5'>
                            {currencies.map(currency => <span className='py-2 px-5 rounded-lg bg-[#272D70]'>{currency}</span>)}
                        </span>
                    </span>

                    <div className='grid grid-cols-3 gap-24'>
                        <div>
                            <h1 className='text-[18px] font-semibold mb-8'>Explore</h1>

                            {exploreOptions.map(option => <span className='text-nowrap block mb-5'>{option}</span>)}
                        </div>

                        <div>
                            <h1 className='text-[18px] font-semibold mb-8'>Company</h1>

                            {companyOptions.map(option => <span className='block mb-5'>{option}</span>)}
                        </div>

                        <div>
                            <h1 className='text-[18px] font-semibold mb-8'>Legal</h1>

                            {legalOptions.map(option => <span className='text-nowrap block mb-5'>{option}</span>
                            )}
                        </div>
                    </div>

                </div>

                <div className='flex justify-between pt-7.5 pb-5 border-t border-[#272D70]'>
                    <span className='font-medium'>Copyright © 2026 Skyvela, All Rights Reserved.</span>
                    <span>
                        {socialLinks.map(link => <a className={`font-medium ${socialLinks.indexOf(link) < 3 ? 'border-r px-4 border-[#B6BAC3]' : 'pl-4'}`}>{link}</a>
                        )}
                    </span>
                </div>
            </div>
        </footer >
    );
};

export default Footer;