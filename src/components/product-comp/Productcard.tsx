"use client"
import React from 'react'
import { ShoppingCart, Heart } from 'lucide-react';
import { ZoomIn } from 'lucide-react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import { Products } from '@/app/types/products.model'
import { addProductToCart } from '@/app/actions/Cart.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useCart } from '@/app/Context/CartContext';
import { StarRating } from 'react-flexible-star-rating';
import { addProductWishList,} from '@/app/actions/wishlist.action';
import { UseWishListCart } from '@/app/Context/WishListContext';

export default function Productcard({ product }: { product: Products }) {
  const {getCartDetails } = useCart()
  //   async function handleaddProduct(productId : string){
 
  //       const response = await addProductToCart(productId)
  //       console.log(response, "added")
  //    toast.success(response?.message)
  //    await getCartDetails()
  //  }
   // const {getCartDetails} = useCart()
     const {getWishListDetails} = UseWishListCart()

    async function handleAddToCart(productId :string) {
      const response = await addProductToCart(productId);
   
      toast.success(response?.message);
    let data= await getCartDetails();
    console.log( data,"cart data" );
    }
    async function handleAddToWishList(productId :string) {
      const response = await addProductWishList(productId);
      console.log(response, "adeddd")
      toast.success(response?.message);
       //  toast.success( "product added from cart");
            console.log("toasted")
     let data = await getWishListDetails(); 
     console.log(data, "done wishlist");
    }
   return (  <>
      <Card className='relative overflow-hidden group bg-pink-100'>
        <div className="absolute top-[150px] right-[-100px] z-1 flex flex-col gap-3 group-hover:right-0 transition-all duration-500 bg-cyan-500">
          
        <button onClick={()=> handleAddToCart(product._id)} className='px-2 py-2 text-black hover:text-blue cursor-pointer '><ShoppingCart /></button>
          
          <button  className='px-2 py-2 text-black hover:text-blue cursor-pointer' 
          onClick={() => handleAddToWishList(product._id)} >  <Heart /></button>
          
           
             <Link className='px-2 py-2 text-black hover:text-blue cursor-pointer' href={`/products/${product._id}`}><ZoomIn/></Link>
        </div>

        <CardHeader>
          <CardTitle className='text-pink-900 text-xl'> {product.title.split(" ").slice(0, 2).join(" ")}</CardTitle>
          <CardDescription> {product.description.split(" ").slice(0, 2).join(" ")}</CardDescription>
        </CardHeader>
        <CardContent> 
          <div className="relative w-full h-[250px] rounded-0 ">
            <Image src={product.imageCover} alt={product.title} fill priority 
              sizes="(max-width:768px) 100vw , (max-width:1200px) 50vw , 25vw" />
          </div>
        </CardContent>

        <CardFooter className='text-center flex-col'>
          <h2 className='text-lg font-bold text-center text-pink-900'>Price <span>{product.price} EGP</span></h2>
        
        <div className="flex gap-2">
                        <StarRating initialRating={Math.floor(product.ratingsAverage)} dimension={5}/>
                        <span className="text-pink-900 text-xl">{product.ratingsAverage}</span>
                      </div></CardFooter>
        </Card>
      </>

      )
}
