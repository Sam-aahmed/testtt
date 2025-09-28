"use client"
import React from 'react'
import  { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

import { getForgetPass } from '../actions/forgetpas.action'


export default function ForgetPassword() {
  const [errorMessage, setErrorMessage] = useState(null);
  const router = useRouter();
  interface Inputs{
  email:string;
}
const {register , handleSubmit , formState: { errors }} = useForm<Inputs>();

 async function onSubmit(values :Inputs){
  
   try {
      const response = await getForgetPass(values);
      console.log(response,"forget done verify");
      if(response?.status === 200){
        router.push('/verify');
      }
    } catch (error) {
      console.error(error);
    }
  }


  
  return  (  <div className='w-1/2 mx-auto my-10'>
       <h2 className='text-3xl tracking-tighter font-bold my-5'>Forget Password</h2>
       <form onSubmit={handleSubmit(onSubmit)}> 
         <Input 
         type='email' 
         placeholder='Enter Your email' 
         className='p-5 my-5' 
         {...register("email" , {required:'Email is required'})} 
         />
         {errors.email && <p className='text-red-800'>{errors.email.message}</p>}
        
         <Button 
         className='px-7 py-5'
         type="submit">
           Verify
         </Button>
         {errorMessage && <p className='text-red-800 text-xl '>{errorMessage}</p>}
        
       </form>
     </div>
   )
 }