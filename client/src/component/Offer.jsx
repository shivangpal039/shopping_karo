import React from 'react'
import { OfferCard } from './offerCard'
import myimage from '../assets/surprise-gadget-festival-social-media-story-design-template_47987-33621.avif'

export const Offer = () => {

  const OfferOption = [
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage},
    {image:myimage}
  ]

  return (
    <div
    className='w-full h-100 '
    >
      <div
      className='w-full h-full flex items-center gap-4 ml-4 overflow-x-auto bg-stone-400
      [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]
      '
      >
        {OfferOption.map((option,index)=>(
          <OfferCard
          key={index}
          image={option.image}
          />
        ))}
        
      </div>
    </div>
  )
}
