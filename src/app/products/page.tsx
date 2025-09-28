import React from 'react'
 import { getProducts } from '../actions/products.action';
 import Productgridsys from '@/components/product-comp/Productgridsys';
import { products } from '@/app/products/page';


 

 

 export default async function products() {
 // const {data : products} = await  getProducts();
  
    const result = await getProducts();
  const products = result?.data || [];
  return (
    <>
     {/* <h2 className='text-3xl textt-center'>Products</h2> */}
    <Productgridsys products={products} />
    </>
      ) }
