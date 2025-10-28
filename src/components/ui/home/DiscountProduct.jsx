'use client'
import React from 'react'
import ProductCard from '../cards/ProductCard'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Products } from '@/constants/data';

const DiscrountProduct = () => {
  return (
    <div className='w-full relative pb-5'>
      <div className='md:w-11/12 w-full mx-auto flex flex-col'>
        <h2 className='text-2xl mb-5 font-bold'>Discounted Products</h2>
        <div className="">

          {/* Swiper Slider */}
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            spaceBetween={20}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 1 },
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className=""
          >
            {Products.map((product, index) => (
              <SwiperSlide
                key={index}
                className="relative flex justify-center"
              >
                <ProductCard {...product} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Swiper Default Navigation Buttons with Custom Styles */}
          <div className="swiper-button-prev !text-[#0FDA48] !rounded-full w-[50px] h-[50px] flex items-center justify-center absolute -left-6 top-1/2 -translate-y-1/2 z-10 transition">
            <IoIosArrowBack className="text-2xl" />
          </div>

          <div className="swiper-button-next !text-[#0FDA48] !rounded-full w-[50px] h-[50px] flex items-center justify-center absolute -right-6 top-1/2 -translate-y-1/2 z-10 transition">
            <IoIosArrowForward className="text-2xl" />
          </div>

        </div>
      </div>
    </div>
  )
}

export default DiscrountProduct;
