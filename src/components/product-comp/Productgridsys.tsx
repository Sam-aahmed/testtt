"use client"
import React from 'react'
import Productcard from './Productcard'
import { Products } from '@/app/types/products.model'
import { useCart } from '@/app/Context/CartContext'


export default function Productgridsys({products} : {products: Products[]}) {
 
  const x =  useCart();
     console.log(x,"Cart");
  console.log(products, "grid products")
  return (
    <div className='container mx-auto'>
      <h2 className="text-4xl text-start tracking-tighter font-extrabold my-7 text-cyan-950">Products :</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
        {products?.map((product)=> <Productcard key={product._id} product={product} />
        )}
</div>
</div>
  )

}
