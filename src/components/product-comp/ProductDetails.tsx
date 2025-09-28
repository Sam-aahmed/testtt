"use client"
import React from 'react'
// import { ZoomIn } from 'lucide-react';
// import products from '@/app/products/page';
// import { Categories } from '@/app/types/category.model'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import {  Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';
import { StarRating } from 'react-flexible-star-rating';
import { ProductDetails } from '@/app/types/productDetails.model';
import { useCart } from '@/app/Context/CartContext';
import { addProductToCart } from '@/app/actions/Cart.action';
import toast from 'react-hot-toast';
//import { addProductWishList } from '@/app/actions/wishlist.action';
//import { UseWishListCart } from '@/app/Context/WishListContext';





export default function ProductDetailscomp({productDetails} : {productDetails : ProductDetails}) {
   
     const {getCartDetails} = useCart()
    // const {getWishListDetails} = UseWishListCart()
    console.log(productDetails, "details")

    async function handleAddToCart(productId :string) {
      const response = await addProductToCart(productId);
      console.log(response);
      toast.success(response?.message);
     await getCartDetails()
    }
    // async function handleAddToWishList(productId :string) {
    //   const response = await addProductWishList(productId);
    //   console.log(response, "added to wishlist");
    //   toast.success(response?.message);
    //  if (getWishListDetails) await getWishListDetails(); 
    // }
    
  return(
      
      <div className="flex justify-between gap-5 items-center">
        <div className="w-full md:w-1/2">
        <h2>{productDetails.title}</h2>
        <Swiper
        slidesPerView={1}
        spaceBetween={3}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        modules={[ Navigation, Pagination]}
        className="mySwiper"
      >
        {productDetails.images.map((src, index)=>
        <>
        <SwiperSlide key={index}>
            <div className='relative h-[600px] w-full'>
        <Image 
        alt="slider-1" 
        src={src}
        className=''
        priority
        loading="eager" 
        fill 
        sizes="(max-width:768px) 100vw (max-width:1200px) 50vw , 25vw" />
            </div>
          
        </SwiperSlide>
      </>
        )}
        
       
      </Swiper> 
      </div>
     <div className="w-full md:w-1/2">
            <h2 className='text-3xl font-bold'>{productDetails.title}</h2>
            <p className='my-7 text-2xl'>{productDetails.description}</p>
            <div className="justify-between items-center flex">
              <div className="catprice">
                <p className='text-lg my-4'>{productDetails.category.name}</p>
                <p className='text-lg my-4'>{productDetails.price} EGP</p>
              </div>
              <div className="flex gap-2">
                <StarRating  initialRating={Math.floor(productDetails.ratingsAverage)} dimension={5}/>
                <span>{productDetails.ratingsAverage}</span>
              </div>
            </div>
            <button onClick={()=> handleAddToCart(productDetails.id)} className='bg-cyan-950 text-white w-full py-4 rounded-lg '> + Add To Cart</button>
        </div>
      </div>
    
  )
}
