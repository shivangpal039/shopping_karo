import React from 'react'
import { MoveUpRight } from 'lucide-react'

import image from '../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif'

export const Orderpagecard = () => {
  return (
    <div className='max-w-4xl w-full border border-gray-200 rounded-lg shadow-sm mb-6 font-sans overflow-hidden'>
        
        {/* Top Header Bar: Order Meta Details */}
        <div className='bg-gray-100 px-5 py-3 border-b flex flex-wrap justify-between items-start text-sm'>
            <div className='flex gap-8'>
                <div className='flex flex-col'>
                    <span className='text-gray-500 uppercase text-xs font-semibold'>Order Placed</span>
                    <span className='text-gray-800 font-medium'>5 September 2026</span>
                </div>
                <div className='flex flex-col'>
                    <span className='text-gray-500 uppercase text-xs font-semibold'>Total</span>
                    <span className='text-gray-800 font-medium'>₹15,490.00</span>
                </div>
                <div className='flex flex-col hidden sm:flex'>
                    <span className='text-gray-500 uppercase text-xs font-semibold'>Ship To</span>
                    <span className='text-blue-600 hover:underline cursor-pointer'>User Name</span>
                </div>
            </div>
            
            <div className='flex flex-col items-end'>
                <span className='text-gray-500 uppercase text-xs font-semibold'>Order # 408-1234567-89012</span>
                <div className='flex gap-2 mt-1 text-blue-600'>
                    <span className='hover:underline cursor-pointer'>View order details</span>
                    <span className='text-gray-300'>|</span>
                    <span className='hover:underline cursor-pointer'>Invoice</span>
                </div>
            </div>
        </div>

        {/* Bottom Section: Product & Tracking */}
        <div className='p-5 flex flex-col md:flex-row justify-between gap-6 bg-white'>
            
            {/* Left side: Image and Item Details */}
            <div className='flex gap-5'>
                {/* Product Image */}
                <div className='w-28 h-28 flex-shrink-0 bg-gray-50 border border-gray-100 rounded-md p-2 flex items-center justify-center'>
                    <img 
                        src={image} 
                        alt="Kelvinator Washing Machine"
                        className='w-full h-full object-contain'
                    />
                </div>

                {/* Status & Title */}
                <div className='flex flex-col gap-1'>
                    <h2 className='text-lg font-bold text-green-700'>
                        Arriving in 2 days
                    </h2>
                    <p className='text-sm text-gray-500 mb-2'>Not yet dispatched</p>

                    <h3 className='font-semibold text-gray-900 text-base line-clamp-2 max-w-md'>
                        Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine
                    </h3>
                    <p className='text-sm text-gray-500'>Model: KWT-A650LG | Color: Grey</p>
                </div>
            </div>

            {/* Right side: Action Buttons */}
            <div className='flex flex-col gap-3 min-w-[200px]'>
                <button className='w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-black py-2 px-4 rounded-md font-medium text-sm transition-colors shadow-sm'>
                    Track package
                    <MoveUpRight size={16} />
                </button>
                <button className='w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 py-2 px-4 rounded-md font-medium text-sm transition-colors shadow-sm'>
                    Cancel order
                </button>
            </div>

        </div>
    </div>
  )
}