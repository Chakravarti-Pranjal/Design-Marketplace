import Image from 'next/image'
import React from 'react'
import { IoMailOutline } from "react-icons/io5";

const Subscribe = () => {
  return (
    <div className='w-full py-5'>
      <div className="w-11/12 mx-auto rounded-md bg-[#263238] text-white p-8 flex items-center gap-4">
        <div>
            <h2 className='text-3xl font-semibold leading-10'>Subscribe to get information, latest news and other
            interesting offers about us</h2>

            <div className='flex mt-10 gap-4 '>
                <div className="bg-white px-5 py-2 text-[#39425D] rounded-sm w-[450px] flex gap-2 items-center">
                    <IoMailOutline className='text-lg' />
                    <input type="email" placeholder='Your email' className='border-none outline-none text-[#39425D]' />
                </div>

                <button className='bg-[#0FDA48] text-white px-8 py-2 rounded-sm'>Subscribe</button>
            </div>
        </div>

        <Image src='/assets/subscribe.png' alt='subscribe' width={600} height={150} className=' ' />
      </div>
    </div>
  )
}

export default Subscribe
