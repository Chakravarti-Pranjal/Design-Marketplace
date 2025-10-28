import React from 'react'
import { SlArrowDown } from 'react-icons/sl'
import Filters from '../ui/category/Filters'

const Category = () => {
  return (
    <>
        <div className="w-full bg-[url('/assets/category.svg')] bg-cover bg-no-repeat h-[350px] flex flex-col items-center justify-center text-white">
            <h1 className="text-5xl font-bold text-[#0FDA48]">Digital Backgrounds</h1>
            <p className=' py-4 text-center'>
            Shop 11,000+ digital backgrounds for your graphic design, illustration, and other creative projects: download marbled <br /> backgrounds, glitter backgrounds, watercolor backgrounds, and more. Elevate your artwork in a few easy clicks and prepare <br /> for plenty of "ooh's" and "ah's" from impressed onlookers, be they friends, family, or clients.
            </p>

            <div className='bg-white text-black px-3 py-1.5 w-[550px]  flex items-ceter rounded-sm mt-2'>
                      <div className='flex items-center gap-15 pr-5'>
                          <p className='font-semibold text-[#374957]'>Assets</p>
                          <SlArrowDown/>
                      </div>
                      <div className='flex items-center gap-12 pl-5 border-l-2 border-[#D4D7E3]'>
                          <input type="text" placeholder='Search all assets' className='text-[#37495766] border-none outline-none' />
                              <button className='text-white bg-[#0FDA48] px-8 py-2 rounded-sm'>Search</button>
                      </div>
                  </div>
        </div>

        <Filters />
    </>
  )
}

export default Category
