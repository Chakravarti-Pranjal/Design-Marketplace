import React from 'react'
import PopularProducts from '../ui/home/PopularProducts'
import { SlArrowDown } from "react-icons/sl";
import Image from 'next/image';
import DiscrountProduct from '../ui/home/DiscountProduct';
import PopularSearches from '../ui/home/Searches';
import Browse from '../ui/home/Browse';
import Subscribe from '../ui/home/Subscribe';
import FollowUs from '../ui/home/FollowUs';

const Category = [
  {
    img: '/assets/category/cat3.png',
    title: 'Graphics',
  },
  {
    img: '/assets/category/cat6.png',
    title: 'Logos',
  },
  {
    img: '/assets/category/cat2.png',
    title: 'Icons',
  },
  {
    img: '/assets/category/cat7.png',
    title: 'Vectors',
  },
  {
    img: '/assets/category/cat4.png',
    title: 'Patterns',
  },
  {
    img: '/assets/category/cat8.png',
    title: 'Clipart',
  },
  {
    img: '/assets/category/cat1.png',
    title: 'Illustrations',
  },
  {
    img: '/assets/category/cat5.png',
    title: 'Lightroom Presets',
  },
]


const Home = () => {
  return (
    <div className='w-full '>
      <div className="relative">
      <div className="w-full bg-[url('/assets/home.svg')] bg-cover bg-no-repeat h-[600px] flex flex-col justify-start relative py-20 pl-20 z-0">
      <h2 className='text-[#0FDA48] text-3xl font-semibold'>Check out the season's biggest trends</h2>
      <h1 className='text-[3.3rem] font-bold text-white mt-6'>Millions of Creative Assets.</h1>
      <h2 className='text-white text-2xl font-semibold'>Find the Newest Products in The Categories You Love</h2>

      <div className='bg-white text-black px-3 py-2 w-[540px] mt-14 mb-10 flex items-ceter rounded-sm'>
          <div className='flex items-center gap-12 pr-5'>
              <p className='font-semibold text-[#374957]'>Assets</p>
              <SlArrowDown/>
          </div>
          <div className='flex items-center gap-12 pl-5 border-l-2 border-[#D4D7E3]'>
              <input type="text" placeholder='Search all assets' className='text-[#37495766] border-none outline-none' />
                  <button className='text-white bg-[#0FDA48] px-8 py-2 rounded-sm'>Search</button>
          </div>
      </div>

      <div className='flex itmes-center gap-2'>
          <span className='bg-[#FFFFFF33] text-white px-2 py-1 text-[12px]  rounded-sm'>Canva Template</span>
          <span className='bg-[#FFFFFF33] text-white px-2 py-1 text-[12px]  rounded-sm'>PSD Template</span>
          <span className='bg-[#FFFFFF33] text-white px-2 py-1 text-[12px]  rounded-sm'>Illustrator Template</span>
          <span className='bg-[#FFFFFF33] text-white px-2 py-1 text-[12px]  rounded-sm'>Corel Draw Template</span>
      </div>

    </div>

    <div className="w-11/12 left-1/2 -translate-x-1/2 mx-auto bg-white rounded-t-4xl shadow-lg p-8 flex gap-8 mt-[-10px] absolute bottom-[-120px]  z-50">
      {Category.map((item, index) => (
        <div className='flex flex-col items-center gap-2' key={index}>
          <Image src={item.img} alt="cat1" width={100} height={100} className='rounded-full shadow-lg '  />
          <p>{item.title}</p>
        </div>
      ))}
      
    </div>
      </div>

      <PopularProducts />
      <DiscrountProduct />
      <PopularSearches />
      <Browse />
      <Subscribe />
      <FollowUs />
    </div>
  )
}

export default Home
