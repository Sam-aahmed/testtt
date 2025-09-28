"use client"
import React, { useContext, useEffect, useState } from 'react'
import { createContext } from 'react';
import { getUserCart } from '../actions/Cart.action';
import { CartData } from '../types/cart.model';
// import { CartData } from '@/types/cart.model';

interface cartContextType{
  cartDetails: CartData | null
  getCartDetails:()=>Promise<void>
  setCartDetails:(cart : CartData |  null)=> void
}
const Cartcontext= createContext<cartContextType>({
  cartDetails : null,
  getCartDetails: async()=>{},
   setCartDetails:()=> {} 
});

export default function CartContextProvider({children}: {children : React.ReactNode}) {
    const [cartDetails , setCartDetails] = useState(null);
   console.log(cartDetails, "cart details");
    async function getCartDetails(){
      const response = await getUserCart();
      console.log(response?.data,"inn");
    setCartDetails(response?.data)
   
    }

    useEffect(()=>{
      getCartDetails()
    },[])
  return <Cartcontext.Provider value={{cartDetails, getCartDetails, setCartDetails}}>
    {children}
  </Cartcontext.Provider>
}
export function useCart() {
    const mycontext= useContext(Cartcontext);
    return  mycontext

}

