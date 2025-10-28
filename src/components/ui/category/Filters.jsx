'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { MdArrowBackIosNew } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import CategoryProducts from './CategoryProducts';

const Filters = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(true);
  return (
    <div className='w-full'>
      <div className='w-full bg-[#EBFFEB] px-10 py-4 my-3 flex items-center '>
        <div className='flex items-center gap-8 border-r border-[#8C8C8C33]  pr-8'>
            <div className='flex items-center gap-3 border p-2 cursor-pointer' >
                <Image src='/icons/filter.png' alt='filter' width={20} height={20} onClick={(prev) => setIsFilterOpen(!prev)} />
                <h2 className='text-2xl font-bold'>Filters</h2>
                <MdArrowBackIosNew />
            </div>

            <p className='text-xl ont-semibold'>697 results</p>
        </div>

        <div className='pl-8'>
            <div className='flex items-center gap-2'>
                {['Best Match', 'Best seller', 'Newest', 'Best Rated', 'Trending'].map((item, index) => (
                    <div key={index} className={`${item.includes('Best Match') ? "bg-[#0FDA48]" : 'bg-[#8C8C8C33] hover:bg-[#0FDA48]'} rounded px-5 py-2  cursor-pointer`}>
                        {item}
                    </div>
                ))}

                <div className='flex items-center pl-4 cursor-pointer'>
                    <span className='text-[#8C8C8C]/70 pr-1'>Short by:  </span>
                        Most relevant
                    <IoIosArrowDown className='pl-1 text-xl' />
                </div>
            </div>
        </div>
      </div>

       <CategoryProducts isOpen={isFilterOpen} /> 
    </div>
  )
}

export default Filters
