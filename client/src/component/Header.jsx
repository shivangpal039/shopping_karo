import React from 'react'

export const Header = () => {
  return (
    <div
    className='w-full h-20 bg-black flex flex-row items-center'
    >
        <h1
        className='text-white w-1/5 font-bold text-2xl ml-4'
        >
            Shopping karo
        </h1>
        <div
        className='w-3/5 bg-amber-50 h-10 rounded-2xl'
        >
            <input
             type="search" 
             name="" 
             id=""
             placeholder='Search'
             className='w-full h-10 rounded-2xl'
             />
        </div>
        <h1
        className='text-white font-bold text-2xl m-8'
        >cart</h1>
        <h1
        className='text-white font-bold m-8 text-2xl'
        >Account</h1>
        

    </div>
  )
}
