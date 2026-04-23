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
        <footer className='pt-24 pb-12 bg-[#1E2358] text-[#FFFFFF] px-4 max-[1140px]'>
            <div className='max-w-285 mx-auto mb-12'>
                <div className='flex flex-col lg:flex-row gap-8 justify-between lg:justify-start mb-12'>
                    <span>
                        <img src={footerIcon} alt="" className='mb-[28.99px]' />

                        <span className='font-semibold min-w-76.5'>Your smart travel companion for flights, hotels, activities and more — across the globe.</span>

                        <h1 className='text-[#D8DBDF] mt-8 mb-2.5'>Language</h1>
                        <span className='flex flex-wrap gap-2.5 mb-8'>
                            {languages.map(language => <span className='py-2 px-5 rounded-lg bg-[#272D70]'>{language}</span>)}
                        </span>

                        <h1 className='text-[#D8DBDF] mb-2.5'>Currency</h1>
                        <span className='flex flex-wrap gap-2.5'>
                            {currencies.map(currency => <span className='py-2 px-5 rounded-lg bg-[#272D70]'>{currency}</span>)}
                        </span>
                    </span>

                    <div className='grid grid-cols-2 md:grid-cols-3 gap-y-6 md:gap-24'>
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

                <div className='flex flex-col md:flex-row justify-start md:justify-between pt-7.5 pb-5 border-t border-[#272D70] gap-2.5 md:gap-0'>
                    <span className='font-medium'>Copyright © 2026 Skyvela, All Rights Reserved.</span>
                    <span className='flex flex-wrap'>
                        {socialLinks.map(link => <a className={`font-medium text-[14px] md:text-[16px] ${socialLinks.indexOf(link) < 3 ? `border-r ${socialLinks.indexOf(link) === 0 ? 'pr-4' : 'px-4'} border-[#B6BAC3]` : 'pl-4'}`}>{link}</a>
                        )}
                    </span>
                </div>
            </div>
        </footer >
    );
};

export default Footer;