import React from 'react'
import { Header } from './component/Header'
import { Offer } from './component/Offer'
import { ShoppingCarts } from './component/ShoppingCarts'
import { Sections } from './component/Sections'
import { Footer } from './component/Footer'

export const Dashboard = () => {
  return (
    <div
      // THE FIX: Added overflow-x-hidden right here!
      className='w-full h-screen overflow-y-auto overflow-x-hidden bg-stone-400 flex flex-col [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
    >
        <Header/>
        
        <main className="flex flex-col gap-8 pb-8 ">
            <Offer/>
            <Sections/>
            <ShoppingCarts/>
            <ShoppingCarts/>
        </main>
        
        <div className="mt-auto">
            <Footer/>
        </div>

    </div>
  )
}