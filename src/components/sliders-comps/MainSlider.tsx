"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import { MoveRight } from 'lucide-react';

export default function MainSlider() {
  return (
    <div className='container mx-auto'>
      <Swiper
        spaceBetween={30}
        effect={'fade'}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        modules={[EffectFade, Navigation, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
            <div className='relative h-[550px] w-150 mx-auto '>
             <Image 
        alt="slider-11" 
        src="/sliders/slider-22.jpg" 
        className=''
        priority
        loading="eager" 
        fill 
        sizes="(max-width:768px) 100vw (max-width:1200px) 50vw , 25vw" />
        
       
        <div className="text-md absolute top-[170px] left-[10px]  justify-content-start align-items-start">
        <h2 className=' font-bold my-7 font-serif'>Summer Collection</h2>
        <p className=' font-bold my-7 font-serif'>Lorem ipsum dolor sit amet consectetur adipisicing elit.!</p>
        <Button className='px-10 my-3 bg-pink-900'>Shop Now <MoveRight /></Button>
        </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='relative h-[550px] w-150 mx-auto'>
        <Image
         alt="slider-1" 
         src="/sliders/slider-33.jpg" 
         className='' 
         priority
         loading="eager"
         fill 
         sizes="(max-width:768px) 100vw (max-width:1200px) 50vw , 25vw" />
        <div className="text-lg absolute top-[10px] left-[40px] text-white ">
        <h2 className=' font-bold my-7'>Summer Collection</h2>
        <p className=' font-bold my-7'>Lorem ipsum dolor sit amet consectetur adipisicing elit!</p>
        <Button className='px-10 my-3 bg-white text-black'>Shop Now <MoveRight /></Button>
        </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='relative h-[550px] w-150 mx-auto'>
        <Image
         alt="slider-1"
         src="/sliders/slider-44.webp" 
         className='' 
         priority
         loading="eager"
         fill 
         sizes="(max-width:768px) 100vw (max-width:1200px) 50vw , 25vw" />
        <div className="text-lg absolute top-[350px] left-[10px] ">
        <h2 className=' font-bold my-7 text-white'>Summer Collection</h2>
        <p className=' font-bold my-7 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing!</p>
        <Button className='px-10 my-3  bg-pink-900 text-white'>Shop Now <MoveRight /></Button>
        </div>
            </div>
        </SwiperSlide>
      </Swiper>
    </div>
  )
}