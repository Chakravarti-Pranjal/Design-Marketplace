import React from 'react'
import ProductCard from '../cards/ProductCard'
import { Products } from '@/constants/data'

const PopularProducts = () => {
  return (
    <div className='w-full py-5 mt-36'>
      <div className='md:w-11/12 w-full mx-auto flex flex-col'>
        <h2 className='text-2xl mb-5 font-bold'>Popular Products</h2>
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 space-y-3 gap-6'>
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

            <div className='flex justify-center my-5 w-full'>
                 <button className='text-white bg-[#0FDA48] hover:bg-green-600  px-16 py-3 text-center rounded-md '>Show More</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default PopularProducts
