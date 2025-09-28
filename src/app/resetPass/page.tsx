"use client"
import React from 'react'
import  { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form'

import { useRouter } from 'next/navigation'
import { getResetPass } from '../actions/resetpass.action'



export default function ResetPassword() {
 const [errorMessage, setErrorMessage] = useState(null);
   const router = useRouter();
   interface Inputs{
    email: string;
   password:string;
 
 }
 const {register , handleSubmit , formState: { errors }} = useForm<Inputs>();
  async function onSubmit(values :Inputs){
   console.log(values , "login");
   try {
     const response = await getResetPass ({
           email: values.email,
       password: values.password,
     });
     console.log(response,"reset password");
     if(response?.status ===200){
       router.push('/login');
     }
   } catch (error) {
     console.error(error);
   }
 }
   return (
     <div className='w-1/2 mx-auto my-10'>
       <h2 className='text-3xl tracking-tighter font-bold my-5'>Login</h2>
       <form onSubmit={handleSubmit(onSubmit)}> 
         <Input 
                type='email' 
                placeholder='Your email' 
                className='p-5 my-5' 
                {...register("email" , {required:'Email is required'})} 
                />
                {errors.email && <p className='text-red-800'>{errors.email.message}</p>} 
         <Input 
         type='password' 
         placeholder='Your New password' 
         className='p-5 my-5' 
         {...register("password" , {required:'Password is required'})} 
         />
         {errors.password && <p className='text-red-800'>{errors.password.message}</p>}
         <Button 
         className='px-7 py-5'
         type="submit">
           Reset Password
         </Button>
         {errorMessage && <p className='text-red-800 text-xl '>{errorMessage}</p>}
      
       </form>
     </div>
   )
 }
 