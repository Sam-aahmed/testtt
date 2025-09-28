"use client"
import { SessionProvider } from 'next-auth/react';
import React from 'react';
import CartContextProvider from './CartContext';
import WishListContextProvider from './WishListContext'
import { Toaster } from 'react-hot-toast';




export default function AuthProvider({children}: {children : React.ReactNode}) {
  return <SessionProvider>
    <CartContextProvider>
      <WishListContextProvider>
{children}
</WishListContextProvider>
    </CartContextProvider>
       <Toaster
  position="top-right"
  reverseOrder={false}
/>
    
  </SessionProvider>
    
    
  
}
