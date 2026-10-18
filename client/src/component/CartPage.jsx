import React from 'react'
import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'
import { useNavigate } from 'react-router-dom' // 1. Import useNavigate
import { Trash2, ShieldCheck } from 'lucide-react'
import image from '../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif'

export const CartPage = () => {
  const navigate = useNavigate(); // 2. Initialize the navigation hook

  return (
    <div className='w-full min-h-screen bg-gray-100 flex flex-col font-sans'>
        <Header />
        
        <main className='flex-1 max-w-6xl mx-auto w-full p-4 md:p-8 flex flex-col lg:flex-row gap-6'>
            
            {/* Left: Cart Items */}
            <div className='w-full lg:w-3/4 bg-white p-6 rounded-xl shadow-sm border border-gray-200'>
                <h1 className='text-2xl font-semibold border-b border-gray-200 pb-4 mb-6'>Shopping Cart</h1>
                
                {/* Single Cart Item */}
                <div className='flex flex-col sm:flex-row gap-6 pb-6 border-b border-gray-100'>
                    <div className='w-full sm:w-32 h-32 flex-shrink-0 bg-gray-50 rounded-lg p-2'>
                        <img src={image} alt="Product" className='w-full h-full object-contain' />
                    </div>
                    
                    <div className='flex-1 flex flex-col'>
                        <div className='flex justify-between items-start mb-2'>
                            <h2 className='text-lg font-medium text-gray-900 line-clamp-2 max-w-md'>
                                Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine
                            </h2>
                            <span className='text-xl font-bold text-gray-900'>₹15,490</span>
                        </div>
                        
                        <p className='text-green-600 text-sm mb-4'>In stock</p>
                        
                        <div className='flex items-center gap-4 mt-auto'>
                            <select className='border border-gray-300 rounded-md px-3 py-1 bg-gray-50 outline-none'>
                                <option>Qty: 1</option>
                                <option>Qty: 2</option>
                            </select>
                            <span className='text-gray-300'>|</span>
                            <button className='text-blue-600 hover:underline flex items-center gap-1 text-sm'>
                                <Trash2 size={16} /> Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Order Summary */}
            <div className='w-full lg:w-1/4'>
                <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-4'>
                    <div className='flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg text-sm'>
                        <ShieldCheck size={20} />
                        Your order is eligible for FREE Delivery.
                    </div>
                    
                    <h2 className='text-xl font-medium mt-2'>
                        Subtotal (1 item): <br/>
                        <span className='font-bold text-gray-900'>₹15,490.00</span>
                    </h2>
                    
                    {/* 3. Added onClick handler to transition to checkout */}
                    <button 
                        onClick={() => navigate('/checkout')}
                        className='w-full bg-amber-400 hover:bg-amber-500 text-black py-3 rounded-xl font-medium transition-colors mt-2 shadow-sm cursor-pointer'
                    >
                        Proceed to Buy
                    </button>
                </div>
            </div>

        </main>
        
        <Footer />
    </div>
  )
}