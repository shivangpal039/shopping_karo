import React from 'react'
import { Header } from './component/Header'
import { Offer } from './component/Offer'
import { ShoppingCarts } from './component/ShoppingCarts'
import { Sections } from './component/Sections'
import { Footer } from './component/Footer'

export const Dashboard = () => {
  return (
    <div
    className='w-full'
    >
        <Header/>
        <Offer/>
        <Sections/>
        <ShoppingCarts/>
        <ShoppingCarts/>
        <Footer/>

    </div>
  )
}
