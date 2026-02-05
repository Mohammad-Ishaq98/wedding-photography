import React from 'react'
import NavBar from './NavBar';

const Footer = () => {
  return (
    <footer className='bg-[#F8F8F8] pb-[1.1875rem]'>
    {/* top section */}
    <NavBar className='hidden lg:inline-block bg-transparent justify-center mb-[2.5rem]'/>
     

     {/* middle section */}

     <p className='text-center font-cormorant font-light text-[1rem] lg:text-[1.75rem] text-text-strong'>
        Lorem ipsum dolor sit amet consectetur. Morbi volut <br className='hidden lg:inline-block'/> tempus posuere viverra massa fames sed. Dignissim <br className='hidden lg:inline-block'/> urisus et ac egestas dignissim.
     </p>

     {/* bottom section */}

     <div className="social_wrapper mt-[3.0625rem] flex justify-center gap-x-[1.6875rem]">
        <img src="/home/fb.png" alt="" />
        <img src="/home/fb.png" alt="" />
        <img src="/home/fb.png" alt="" />
        <img src="/home/fb.png" alt="" />
     </div>

    <p className='mt-[2rem] text-center font-cormorant font-medium text-[1rem] lg:text-[1.25rem] text-text-strong'>Copyright 2024 All Rights Reserved</p>
    </footer>
  )
}

export default Footer