import React from 'react'
import { getCategories } from '../actions/categories.action'
import Categorygridsys from '@/components/category-comp/Categorygridsys';
import { Categories } from '@/app/types/category.model';


export default async function Categories() {
  //const {data : categories} = await  getCategories();
    const result = await getCategories();
  const Categories = result?.data || [];
  return (
    <>
    <Categorygridsys categories= {categories} />
    </>
  )
}
