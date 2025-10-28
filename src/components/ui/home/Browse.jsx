import Image from 'next/image';
import Link from 'next/link'
import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";

const Browse = () => {
  return (
    <div className='w-full py-5 '>
      <div className="w-11/12 mx-auto flex items-center gap-4">
        <div className='shadow-xl shadow-[#0000001A] p-4 bg-white rounded-md flex gap-5 items-center w-full'>
            <Image src='/assets/brow1.png' alt='brows' width={100} height={100}   />

            <div>
                <h2 className="text-2xl font-semibold">Browse best rated items</h2>
                <Link href='/' className='text-[#4285F4] cursor-pointer flex items-center gap-2'>Browse now <FaArrowRightLong /> </Link>
            </div>
        </div>

        <div className='shadow-xl shadow-[#0000001A] p-4 bg-black text-white rounded-md flex gap-5 items-center w-full'>
            <Image src='/assets/brow2.png' alt='brows' width={100} height={100}   />

            <div>
                <h2 className="text-2xl font-semibold">Discover best selling items</h2>
                <Link href='/' className='text-[#0FDA48] cursor-pointer flex items-center gap-2'>Browse now <FaArrowRightLong /> </Link>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Browse
