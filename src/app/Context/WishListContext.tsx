// import React, { useEffect, useState } from 'react'
// import { createContext, useContext } from 'react';
"use client"
import { createContext, useContext, useEffect, useState } from 'react';
import { getUserWishList } from '../actions/wishlist.action';
import { WishListData } from '../types/wishlist.model';

interface WishListContextType{
  wishlistDetails: WishListData | null
  // getWishListDetails?:()=>Promise<void>
  getWishListDetails: (() => Promise<void>) 
  
}
export const WishListContext = createContext<WishListContextType>({
  wishlistDetails: null,
  getWishListDetails: async()=>{}
});
 
 
 export default function WishListContextProvider({children}: {children : React.ReactNode}) {
    const [wishlistDetails, setWishListDetails] = useState(null)
      console.log(wishlistDetails,"list")
       async function getWishListDetails(){
          const response = await getUserWishList();
          console.log(response?.data,"inn");
        setWishListDetails(response?.data)
        }
    
        useEffect(()=>{
          getWishListDetails()
        },[])
   return  <WishListContext.Provider value={{wishlistDetails, getWishListDetails,setWishListDetails}}>
    {children}
  </WishListContext.Provider>
 }
  export function UseWishListCart(){
    const mycontext = useContext(WishListContext)
    return mycontext;
  }