import React from 'react'
import { Header } from './component/Header'
import { Offer } from './component/Offer'
import { ShoppingCarts } from './component/ShoppingCarts'
import { Sections } from './component/Sections'
import { Footer } from './component/Footer'

export const Dashboard = () => {
  return (
<<<<<<< HEAD
    <div className='w-full bg-gray-50 min-h-screen flex flex-col'>
        <Header />
        <Offer />
        <Sections />
        <ShoppingCarts title="Trending Products" productType="trending" />
        <ShoppingCarts title="Newly Arrived" productType="new" />
        <Footer />
=======
    <div
    className='w-full'
    >
        <Header/>
        <Offer/>
        <Sections/>
        <ShoppingCarts/>
        <ShoppingCarts/>
        <Footer/>

>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
    </div>
  )
}
