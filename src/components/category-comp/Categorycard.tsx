
import React from 'react'
import { Categories } from '../../app/types/category.model';
import {
  Card,
 // CardAction,
  CardContent,
 // CardDescription,
  CardFooter,
  CardHeader,
 // CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'

export default function Categorycard({category}: {category : Categories}) {
  return (
     <>
        <Card className='bg-cyan-50'>
            
      <CardHeader>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-[250px] rounded-0">
    <Image
    src={category.image}
    alt={category.name}
    fill
    sizes="(max-width:768px) 100vw , (max-width:1200px) 50vw , 25vw"
    />
        </div>
      </CardContent>
      <CardFooter className='text-center '>
        <h2 className='font-bold text-center text-lg text-cyan-900'>{category.name}</h2>
      </CardFooter>
    </Card>
        </>
  )
}
