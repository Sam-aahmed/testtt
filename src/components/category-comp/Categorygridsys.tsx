import React from 'react'
import { Categories } from '@/app/types/category.model';
import Categorycard from './Categorycard';

export default function Categorygridsys({categories} : {categories : Categories[]}) {
  return (
    <div className='container mx-auto'>
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
   {categories.map((category)=> <Categorycard key={category._id} category={category}/>
)}
      </div>
    </div>
  )
}
