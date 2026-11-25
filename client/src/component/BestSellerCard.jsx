import React from 'react'
import { Crown, ArrowRight } from 'lucide-react'

export const BestSellerCard = () => {
  return (
    <div className='bg-white p-5 rounded-xl border border-gray-200 shadow-sm h-full flex flex-col'>
        <div className='flex justify-between items-center mb-4'>
            <h2 className='text-lg font-semibold text-gray-900 flex items-center gap-2'>
                <Crown size={20} className='text-amber-500' />
                Top Best Seller
            </h2>
            <button className='text-sm text-blue-600 hover:underline'>View all</button>
        </div>

        <div className='flex-1 flex flex-col items-center justify-center text-center'>
            {/* Placeholder Image Box */}
            <div className='w-32 h-32 bg-gray-100 rounded-lg border border-gray-200 mb-4 flex items-center justify-center'>
                <span className='text-gray-400 text-xs'>Product Image</span>
            </div>
            
            <h3 className='font-medium text-gray-900 line-clamp-1'>Sony WH-1000XM5 Headphones</h3>
            <p className='text-sm text-gray-500 mt-1'>Electronics / Audio</p>
            
            <div className='w-full grid grid-cols-2 gap-4 mt-6 border-t border-gray-100 pt-4'>
                <div>
                    <p className='text-xs text-gray-500 uppercase font-semibold'>Units Sold</p>
                    <p className='text-lg font-bold text-gray-900'>1,248</p>
                </div>
                <div>
                    <p className='text-xs text-gray-500 uppercase font-semibold'>Revenue</p>
                    <p className='text-lg font-bold text-green-600'>$436,800</p>
                </div>
            </div>
        </div>
    </div>
  )
}