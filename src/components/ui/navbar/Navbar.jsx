'use client'
import Link from 'next/link';
import React, { useState } from 'react'
import { FaCartPlus } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";


const Navbar = () => {
  const [cartSize, setCartSize] = useState(4);
  return (
    <div className='w-full '>
      <div className="bg-black text-white">
        <div className="w-11/12 mx-auto flex items-center justify-between py-3">
            <Link href='/'><h2>Logo here</h2></Link>
            <div className='flex items-center gap-3'>
            {['Canva', 'PSD Template', 'Illustrator Template', 'Corel Draw Template'].map((item, index) => (
              <Link href='/' key={index} className='bg-[#FFFFFF33] cursor-pointer text-white rounded px-2 py-1 text-sm'>{item}</Link>
            ))}
              
              
            </div>

            <div className='flex items-center gap-4 text-white'>
              <div className='relative'>
                 <FaCartPlus className='text-2xl' />
                 <p className='text-white bg-[#0FDA48] w-4 h-4 rounded-full text-[11px] top-[-6px] right-[-8px] absolute flex items-center justify-center'>{cartSize}</p>
              </div>
              <FaUserCircle className='text-2xl' />
              <Link href="/auth">Sign In</Link>
            </div>
        </div>
      </div>

      <div className="bg-white text-black">
        <div className="w-11/12 mx-auto py-3 flex items-center justify-between">
            <div className='flex items-center gap-12'>
            {['Graphics', 'Logos', 'Icons', 'Vectors', 'Patterns', 'Clipart', 'Illustrations', 'Lightroom Presets'].map((item, index) => (
              <Link href="/" key={index} className='cursor-pointer hover:text-[#0FDA48]'>{item}</Link>
            ))}
            </div>

            <div className=' border-l-2 border-black/20 pl-4'>
              <Link href='/'>Pixellab</Link>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
