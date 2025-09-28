"use client"
import React from 'react'
import { Badge } from "@/components/ui/badge"
import {
  NavigationMenu,
  //NavigationMenuContent,
  //NavigationMenuIndicator,
  NavigationMenuItem,
 // NavigationMenuLink,
  NavigationMenuList,
 // NavigationMenuTrigger,
 // NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { useCart } from '@/app/Context/CartContext'
//import Wishlist from './../../app/wishlist/page';
import { UseWishListCart } from '@/app/Context/WishListContext'

export default function Navbar() {
  const session = useSession()
  const {cartDetails} = useCart();
  const {wishlistDetails} = UseWishListCart()
  console.log(wishlistDetails, "Navbar")
  return (
   <div>
      <NavigationMenu className='text-md p-5 max-w-7xl flex justify-between items-center mx-auto bg-pink-200 '>
        
  <NavigationMenuList className='text-3xl font-semibold tracking-tighter'>
    <NavigationMenuItem >
      <Link href="/" className='text-pink-900 font-serif'> DailyFit</Link>
      </NavigationMenuItem>
  </NavigationMenuList>

  <NavigationMenuList className='font-lighter gap-[50px] text-bold text-purple-800 '>
    <NavigationMenuItem>
      <Link href="/" className="hover:text-2xl hover:text-pink-800">Home</Link>
    </NavigationMenuItem>
<NavigationMenuItem>
      <Link href="/products"className="hover:text-2xl hover:text-pink-800 ">Products</Link>
    </NavigationMenuItem>
<NavigationMenuItem>
      <Link href="/cart" className="hover:text-2xl hover:text-pink-800">Cart</Link>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <Link href="/categories" className="hover:text-2xl hover:text-pink-800">Categories</Link>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <Link href="/brands" className="hover:text-2xl hover:text-pink-800">Brands</Link>
    </NavigationMenuItem>
     <NavigationMenuItem>
      <Link href="/wishlist" className="hover:text-2xl hover:text-pink-800">Wish List</Link>
    </NavigationMenuItem>
  </NavigationMenuList>

<NavigationMenuList className='font-bold gap-4'>
  <NavigationMenuItem>
    <button className='relative'>
      {cartDetails?.numOfCartItems && 
      <Badge  className='absolute top-[-20px] left-[-25px] bg-black text-white'>{cartDetails?.numOfCartItems}</Badge>
      }
      
      <ShoppingCart  className="text-pink-900"/>
    </button>
  </NavigationMenuItem>
  <NavigationMenuItem>
     <Link className='relative' href="/wishlist">
      <Badge className='absolute top-[-20px] right-[-25px]  bg-black text-white'>{cartDetails?.numOfCartItems}</Badge>
      <Heart className="text-pink-900" />
    </Link>
  </NavigationMenuItem>
  {session.data ? <NavigationMenuItem className='gap-3'>
      <Link href="/" onClick={()=>signOut({callbackUrl:"/login"})} className="text-pink-900 text-xl" >Logout</Link>
    </NavigationMenuItem> : <>
    <NavigationMenuItem>
      <Link href="/login">Login</Link>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <Link href="/register">Register</Link>
    </NavigationMenuItem>
    </> }
   
     
</NavigationMenuList>
</NavigationMenu>
    </div>
  )
}
