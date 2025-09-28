import MainSlider from '@/components/sliders-comps/MainSlider'
import React from 'react'
import { getCategories } from './actions/categories.action'
import CatSliderComp from '@/components/sliders-comps/CatSliderComp';
import { getServerSession } from 'next-auth';
import { options } from './api/auth/[...nextauth]/route';
import Productgridsys from '@/components/product-comp/Productgridsys';
import products from './products/page';



export default async function Home() {
  
  const session = await getServerSession( options);
  if(!session){
    return <p>You need to login</p>
  }
  const response = await getCategories();
  const data = response?.data;
  // const {data : products} = await getProducts()
    return (
    <>
      <MainSlider/>
      <div className="my-5">
        <CatSliderComp category={data} />
</div>
      {/* <Productgridsys products={products} /> */}
      
    </>
  )
}
