"use client"
import React, { useContext} from 'react'
import {
    Table,
    TableBody,
    //TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import Image from 'next/image'
import { Badge } from '../ui/badge'
import { addProductWishList, deleteProductWishList, getUserWishList } from '@/app/actions/wishlist.action';
import toast from 'react-hot-toast';
//import WishListContextProvider, { WishListContext } from '@/app/Context/WishListContext'
import { WishListContext } from './../../app/Context/WishListContext';
import { addProductToCart } from '@/app/actions/Cart.action'
import { useCart } from '@/app/Context/CartContext'
export default function WishlistTable() {

         let {wishlistDetails, getWishListDetails} = useContext(WishListContext)

       //  console.log("table wishlist",WishListContextProvider)
         async function removedCart(productId : string){
            const response = await deleteProductWishList(productId);
            console.log(response, "cart removed")
           toast.success( "product removed from cart");
        
            await getWishListDetails();
            console.log("toasr")
         }
        // console.log("table wishlist",WishListContextProvider)
       async function updateCart(productId : string, count : number){
            const response = await addProductWishList(productId, count);
            console.log(response, "cart updated")
            toast.success("product updated in wishlist");
            await getUserWishList ()
          }
    const {getCartDetails } = useCart()

    async function handleAddToCart(productId :string) {
      const response = await addProductToCart(productId);
   
      toast.success(response?.message);
    let data= await getCartDetails();
    console.log( data,"cart data" );
    }

    return (
        <div>
            <Table className='w-3/4 mx-auto'>
                <TableHeader>
                    <TableRow>
                        <TableHead className=" text-center not-[]:p-6 text-2xl text-pink-900">My wishList</TableHead>

                    </TableRow>
                </TableHeader>
                <TableBody>
                     {wishlistDetails?.data?.map((product) => (
                    <TableRow key={product.id}>

                        <TableCell className="font-medium p-3">
                            <div className="flex items-center gap-4 justify-center text-center">
                                <div className="relative">
                                    <Badge onClick={() => removedCart(product.product._id)}  className="absolute top[-10] left-[-10] cursor-pointer">X</Badge>
                                    <Image src={product.imageCover} width={60} height={60} alt="image"/>
                                   {/* //src="https://ecommerce.routemisr.com/Route-Academy-products/1680402411833-cover.jpeg" width={60} height={60} alt="image" */}
                                    {/* <P>Product Title</P> */}
                                     <p>{product.title.split(" ").slice(0, 2).join(" ")}</p>
                                   </div>
                                    <div className="d-flex text-lg">
                                        <h2 className='text-lg text-cyan-900'>Title</h2>
                                        <p>{product.price} EGP</p>
                                    
                                </div>
                            </div>
                        </TableCell>

                        <TableCell className='p-3'>
                            <div className="flex  justify-end items-end">

                                <button onClick={()=> handleAddToCart(product._id)} className="border-1 border-slate-500 rounded-md px-2  bg-pink-900 text-white text-lg py-1 cursor-pointer">+ Add to Cart</button>
                            </div>
                        </TableCell>

                    </TableRow>
                     ))}
                </TableBody>
            </Table>
        </div>
    )
}
