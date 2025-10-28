'use client'
import { Products, Products2 } from '@/constants/data'
import React, { useState } from 'react'
import ProductCard from '../cards/ProductCard'
import Pagination from '../Pagination'

const SearchResult = ({isOpen}) => {
    const [page, setPage] = useState(1)
  return (
     <div className='w-full'>
        <div className=" px-9 pt-4 pb-8 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        {isOpen && 
            <aside className="w-full md:w-[415px] space-y-4 mr-3 ">
            <div className="bg-white shadow rounded-md p-6 border border-[#D4D7E3]/40 h-[2100px]">
              <h2 className="font-bold text-2xl mb-3">Popular Filters</h2>
              <hr className='text-[#E7E7E7]' />
              
              {/*Category */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Categories</h2>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Stock Footage
                  </div>
                  139
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Motion Graphics
                  </div>
                  234
                </div>
              </div>
              </div>
              <hr className='text-[#E7E7E7]' />
    
              {/*Stock Footage Category */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Stock Footage Categories</h2>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Buildings
                  </div>
                  139
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Business, Corporate
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Cartoons
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    City
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Construction
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Education
                  </div>
                  234
                </div>
              </div>
              <p className='text-[#2C8CF4] mt-1.5 cursor-pointer'>Show more</p>
              </div>
              <hr className='text-[#E7E7E7]' />
    
              {/*Resolution */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Resolution</h2>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    720p (HD)
                  </div>
                  139
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    1080p (Full HD)
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    2K
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    4K (UHD)
                  </div>
                  234
                </div>
              </div>
              </div>
              <hr className='text-[#E7E7E7]' />
    
              {/*Frame Rate */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Frame Rate</h2>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    23.98 fps
                  </div>
                  139
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    24 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    25 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    29.97 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    30 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    40 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    50 fps
                  </div>
                  234
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    More than 60 fps
                  </div>
                  234
                </div>
              </div>
              </div>
              <hr className='text-[#E7E7E7]' />
    
              {/*Length */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Length</h2>
                <div>
                  <input type="range" name="" id="" className='w-full' />
                </div>
              </div>
              <hr className='text-[#E7E7E7]' />
    
              {/*Properties */}
              <div className='my-5'>
              <h2 className="font-bold text-xl mt-3 mb-2">Properties</h2>
              <div className='space-y-1.5'>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Alpha Channel
                  </div>
                  139
                </div>
                <div className='flex items-center justify-between text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <input type="checkbox" name="" id="" className='border border-[#D0D5DD] p-2' />
                    Looped
                  </div>
                  234
                </div>
              </div>
              </div>
              
              {/*Related tags */}
              <div className='my-8'>
              <h2 className="font-bold text-xl mt-3 mb-2">Related Tags</h2>
              <div className='space-y-1.5 flex gap-2 flex-wrap'>
                {['Logo', 'Flyer', 'Icon', 'Boucher', 'Poster', 'T-shirt', 'Poster', 'T-shirt', 'After Effect', 'Book', 'Background Mockup', 'Business Card', 'Boucher', 'Poster'].map((item, index)=> (
                  <p key={index} className="rounded-full border border-[#000]/20 text-[#000]/20 px-5 py-1">
                    {item}
                  </p>
                ))}
              </div>
              </div>
    
              {/*Related tags */}
              <div className='my-8'>
              <h2 className="font-bold text-xl mt-3 mb-2">Related Tags</h2>
                <div className="space-y-1">
                  <div className='flex items-center gap-2'>
                    <input type="radio"  />
                    All Products
                  </div>
                  <div className='flex items-center gap-2'>
                    <input type="radio"  />
                    Single Items
                  </div>
                  <div className='flex items-center gap-2'>
                    <input type="radio"  />
                    Bundles
                  </div>
                </div>
              </div>
    
            </div>
        </aside>
        }
    
        {/* Product Grid */}
        <main className={`${isOpen ? "w-3/4" : "w-full"} `}>
            <div className={`grid grid-cols-1 md:grid-cols-2 ${isOpen ? "lg:grid-cols-2" : "lg:grid-cols-3"}  space-y-3 gap-5`}>
                {Products2.map((product, index) => (
                    <ProductCard
                    key={index}
                    image={product.image}
                    title={product.title}
                    author={product.author}
                    authorImg={product.authorImg}
                    price={product.price}
                    ratings={product.ratings}
                    ratingCount={product.ratingCount}
                    sales={product.sales}
                    />
                ))}
            </div>
    
        </main>
      </div>
    
          <div className="w-11/12 mx-auto pb-10 ">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  space-y-3 gap-5`}>
          {Products.map((product, index) => (
              <ProductCard
              key={index}
              image={product.image}
              title={product.title}
              author={product.author}
              authorImg={product.authorImg}
              price={product.price}
              ratings={product.ratings}
              ratingCount={product.ratingCount}
              sales={product.sales}
              />
          ))}
      </div>    
          </div>

          <Pagination
                currentPage={page}
                totalPages={55}
                onPageChange={(p) => setPage(p)}
            />
        </div>
  )
}

export default SearchResult
