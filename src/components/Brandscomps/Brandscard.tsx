import { Brands } from '@/app/types/brands.model'
import React from 'react'
import {
  Card,
  //CardAction,
  CardContent,
 // CardDescription,
  CardFooter,
  CardHeader,
  //CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'

export default function Brandscard({Brand}: {Brand : Brands}) {

  return (
    <>
    <Card >
        
  <CardHeader>
  </CardHeader>
  <CardContent>
    <div className="relative w-full h-[150px] rounded-0">
<Image
src={Brand.image}
alt={Brand.name}
fill
sizes="(max-width:768px) 100vw , (max-width:1200px) 50vw , 25vw"
/>
    </div>
  </CardContent>
  <CardFooter className='text-center '>
    <h2 className='text-lg font-bold text-center mx-auto'>{Brand.name}</h2>
  </CardFooter>
</Card>
    </>
  )
}
