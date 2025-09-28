import { LoaderCircle } from 'lucide-react'
import React from 'react'

export default function loading() {
  return (
    <div className='flex justify-items-center items-center h-screen'>
        <LoaderCircle className='animate-spin size={70}'/>
        <p className='text-3xl'>Loading</p>
    </div>
  )
}
