"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { IoIosArrowDown } from 'react-icons/io'
import { MdArrowBackIosNew } from 'react-icons/md'
import SearchResult from './SearchResult'

const SearchFilter = () => {
        const [isFilterOpen, setIsFilterOpen] = useState(true);
  return (
    <div className='w-full'>
          <div className='w-full  bg-[#EBFFEB] px-16 py-4 my-3 flex items-center gap-12 '>
            <div className='flex items-center  pr-8'>
            Price is in US dollars and excludes tax and handling fees
            </div>
    
            <div className='pl-8'>
                <div className='flex items-center gap-2'>
                    {['Best Match', 'Best seller', 'Newest', 'Best Rated', 'Trending'].map((item, index) => (
                        <div key={index} className={`${item.includes('Best Match') ? "bg-[#0FDA48]" : 'bg-[#8C8C8C33] hover:bg-[#0FDA48]'} rounded px-5 py-2  cursor-pointer`}>
                            {item}
                        </div>
                    ))}
    
                </div>
            </div>
          </div>
    
           <SearchResult isOpen={isFilterOpen} /> 
        </div>
  )
}

export default SearchFilter
