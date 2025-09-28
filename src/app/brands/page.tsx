import React from 'react'
import { getBrands } from '../actions/brands.action';
import Brandsgridsys from '@/components/Brandscomps/Brandsgridsys';

export default async function Brandspage() {
  const result = await getBrands();
  const Brands = result?.data || []
 // const {data : Brands} = await getBrands();
  return (
   
    <Brandsgridsys Brands={Brands}  />
  )
}
