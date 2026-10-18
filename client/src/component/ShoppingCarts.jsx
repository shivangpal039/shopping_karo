import React from 'react'
import { ShoppingCard } from './ShoppingCard'
import image from "../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif"

export const ShoppingCarts = () => {
  const ShoppingCardOptions = [
    {
      productName: "Washing Machine",
      price: "₹15,536",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Smart LED TV",
      price: "₹24,999",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Double Door Refrigerator",
      price: "₹28,500",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Microwave Oven",
      price: "₹8,499",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Air Conditioner",
      price: "₹34,999",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Water Purifier",
      price: "₹12,499",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Vacuum Cleaner",
      price: "₹5,999",
      image: image,
      to: '/product/123'
    },
    {
      productName: "Kitchen Chimney",
      price: "₹10,999",
      image: image,
      to: '/product/123'
    },
  ]

  return (
    <div
      className='w-full py-8 px-4 flex gap-4 items-center overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
    >
      {
        ShoppingCardOptions.map((option, index) => (
          <div key={index} className='w-[400px] flex-shrink-0'>
            <ShoppingCard
              to={option.to}
              productName={option.productName}
              price={option.price}
              image={option.image}
            />
          </div>
        ))
      }
    </div>
  )
}