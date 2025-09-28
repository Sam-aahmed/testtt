import { Brands } from '@/app/types/brands.model'
import React from 'react'
import Brandscard from './Brandscard'

export default function Brandsgridsys({Brands} : {Brands : Brands[]}) {
  return (
    <div className='container mx-auto '>
      <h1 className='text-3xl text-center'>All Brands</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Brands.map((Brand)=> <Brandscard key={Brand._id} Brand={Brand}/>
    
         )}
      </div>
    </div>
  )
}
