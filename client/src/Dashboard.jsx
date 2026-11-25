import React from 'react'
import { Header } from './component/Header'
import { Offer } from './component/Offer'
import { ShoppingCarts } from './component/ShoppingCarts'
import { Sections } from './component/Sections'
import { Footer } from './component/Footer'

export const Dashboard = () => {
  return (
    <div className='w-full bg-gray-50 min-h-screen flex flex-col'>
        <Header />
        <Offer />
        <Sections />
        <ShoppingCarts title="Trending Products" productType="trending" />
        <ShoppingCarts title="Newly Arrived" productType="new" />
        <Footer />
    </div>
  )
}
