import React from 'react'



export const OfferCard = ({image}) => {
  return (
    <div
    className='w-[250px] h-[96%] bg-white rounded-2xl
    overflow-hidden shrink-0
    '
    >
        <img 
        src={image}  
        className='w-full h-full object-cover'
        />


    </div>
  )
}
