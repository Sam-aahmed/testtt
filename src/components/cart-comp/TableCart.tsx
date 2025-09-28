"use client"
import React from 'react'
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
import { useCart } from '@/app/Context/CartContext';
import { removeProduct, updateProduct } from '@/app/actions/Cart.action'
import toast from 'react-hot-toast'
//import { CartProduct } from '@/app/types/cart.model'
import Link from 'next/link'



export default function TableCart() {
     const {cartDetails, getCartDetails} = useCart();
     console.log("TableCart products:", cartDetails);

     async function removeCart(productId : string){
        const response = await removeProduct(productId);
        console.log(response, "cart removed")
        toast.success("product removed from cart");
          await getCartDetails()
           console.log(response, "cart removed")
     }
      async function updateCart(productId : string, count : number){
        const response = await updateProduct(productId, count);
        console.log(response, "cart removed")
        toast.success("product updated from cart");
        if(getCartDetails) await getCartDetails()
      }
    return (
      <> {cartDetails ?
       <div>
        <Table className='w-3/4 mx-auto bg-pink-100'>
          <TableHeader>
            <TableRow className=" text-xl">
              <TableHead className="p-6 text-cyan-950">Products</TableHead>
              <TableHead className="p-6  text-cyan-950">Price</TableHead>
              <TableHead className="p-6  text-cyan-950">Quantity</TableHead>
              <TableHead className="p-6  text-cyan-950">SubTotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cartDetails?.products.map((product) => (
              <TableRow key={product._id}>
                <TableCell className="font-medium p-3">
                  <div className="flex items-center gap-4 justify-center text-center">
                    <div className="relative">
                      <Badge onClick={() => removeCart(product.product.id)} className="absolute top[-10] left-[-10] cursor-pointer">X</Badge>
                      <Image src={product.product.imageCover} width={60} height={60} alt="image" />
                    </div>
                    <p className="text-cyan-800 font-lighter text-xl"> {product.product.title.split(" ").slice(0, 2).join(" ")}</p>
                  </div>
                </TableCell>
                <TableCell className='text-center p-3 text-lg text-cyan-900'>{product.price} EGP</TableCell>
                <TableCell className='p-3'>
                  <div className="flex items-center p-3 gap-2 justify-center text-center">
                    <button onClick={() => updateCart(product.product.id, product.count + 1)} className="border-1 border-slate-500 rounded-md px-2 py-1 cursor-pointer">+</button>
                    <p>{product.count}</p>
                    <button onClick={() => updateCart(product.product.id, product.count - 1)} className="border-1 border-slate-500 rounded-md px-2 py-1 cursor-pointer">-</button>
                  </div>
                </TableCell>
                <TableCell className="text-center p-3 text-cyan-900 text-lg">{product.price * product.count} EGP </TableCell>
              </TableRow>
            ))}
            <TableRow className=''>
              <TableCell className='text-center p-6 text-lg text-cyan-900'> Total Price</TableCell>
              <TableCell className='text-center p-6 col-span={2} text-lg text-cyan-900'>
                {cartDetails?.totalCartPrice}
              </TableCell>
              <TableCell className=' text-center p-6'>
                <button className="px-10 py-5 text-white rounded-md  justify-end items-end bg-cyan-900 ">
                 <Link href="/checkout">CheckOut</Link> 
                  
                  </button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      : 
      <h2 className='text-center text-3xl'>u need to add products to the cart</h2>}
      </>
    )

}
