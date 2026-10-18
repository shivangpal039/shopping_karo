import React, { useState } from 'react'
import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'
import { Orderpagecard } from './Orderpagecard.jsx'
import { ChevronRight, PackageSearch, RefreshCcw } from 'lucide-react'

export const Orderpage = () => {
  // 1. Create a state variable to track the active tab
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className='w-full min-h-screen bg-gray-50 flex flex-col'>
        <Header />
        
        <div className='w-full flex justify-center flex-grow py-8 px-4'>
            <div className='max-w-4xl w-full'>
                
                {/* Top Section */}
                <div>
                    {/* Breadcrumbs */}
                    <div className='flex items-center gap-1 mt-2 mb-8 text-sm'>
                        <span className='text-blue-600 hover:underline hover:text-amber-700 cursor-pointer transition-colors'>
                            Your Account
                        </span>
                        <ChevronRight size={16} className='text-gray-500 mt-0.5' />
                        <span className='text-amber-800 font-medium cursor-default'>
                            Your Orders
                        </span>
                    </div>

                    {/* Header & Search Section */}
                    <div className='flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6'>
                        <h1 className='text-3xl font-semibold'>Your Orders</h1>
                        <div className='flex gap-3 w-full md:w-auto'>
                            <input 
                                type="search" 
                                placeholder='Search all orders'
                                className='w-full md:w-72 px-4 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm'
                            />
                            <button className='px-5 py-2 text-sm bg-black hover:bg-gray-800 text-white rounded-lg transition-colors shadow-sm whitespace-nowrap cursor-pointer'>
                                Search Orders
                            </button>
                        </div>
                    </div>

                    {/* 2. Navigation Tabs with onClick events and conditional styling */}
                    <div className='flex gap-6 border-b border-gray-300 w-full mb-6 select-none'>
                        <div 
                            onClick={() => setActiveTab('orders')}
                            className={`cursor-pointer font-medium pb-2 px-1 transition-colors ${activeTab === 'orders' ? 'text-black border-b-2 border-amber-500' : 'text-gray-600 hover:text-blue-600'}`}
                        >
                            Orders
                        </div>
                        <div 
                            onClick={() => setActiveTab('buy-again')}
                            className={`cursor-pointer font-medium pb-2 px-1 transition-colors ${activeTab === 'buy-again' ? 'text-black border-b-2 border-amber-500' : 'text-gray-600 hover:text-blue-600'}`}
                        >
                            Buy Again
                        </div>
                        <div 
                            onClick={() => setActiveTab('not-shipped')}
                            className={`cursor-pointer font-medium pb-2 px-1 transition-colors ${activeTab === 'not-shipped' ? 'text-black border-b-2 border-amber-500' : 'text-gray-600 hover:text-blue-600'}`}
                        >
                            Not Yet Shipped
                        </div>
                    </div>
                </div>

                {/* 3. Conditional Rendering: Show content based on which tab is active */}

                {/* --- TAB 1: ORDERS --- */}
                {activeTab === 'orders' && (
                    <div className='animate-in fade-in duration-300'>
                        <div className='flex items-center gap-2 mb-6 text-sm'>
                            <div className='font-medium text-gray-900'>
                                1 order <span className='font-normal text-gray-600'>placed in</span>
                            </div>
                            
                            <div className='relative'>
                                <select 
                                    className='appearance-none bg-white border border-gray-300 hover:bg-gray-50 rounded-md py-1 pl-3 pr-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer text-sm font-medium'
                                    defaultValue="30days"
                                >
                                    <option value="30days">past 30 days</option>
                                    <option value="3months">past 3 months</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-col gap-6'>
                            <Orderpagecard />
                        </div>
                    </div>
                )}

                {/* --- TAB 2: BUY AGAIN --- */}
                {activeTab === 'buy-again' && (
                    <div className='animate-in fade-in duration-300 flex flex-col items-center justify-center py-16 bg-white border border-gray-200 rounded-lg shadow-sm'>
                        <RefreshCcw size={48} className='text-gray-300 mb-4' />
                        <h2 className='text-xl font-semibold text-gray-900 mb-2'>Buy your favorite items again</h2>
                        <p className='text-gray-500 text-sm'>There are no recommended items for you to buy again at this time.</p>
                        <button className='mt-6 px-4 py-2 bg-white border border-gray-300 shadow-sm rounded-md text-sm font-medium hover:bg-gray-50 transition-colors'>
                            Browse past purchases
                        </button>
                    </div>
                )}

                {/* --- TAB 3: NOT YET SHIPPED --- */}
                {activeTab === 'not-shipped' && (
                    <div className='animate-in fade-in duration-300'>
                        <div className='flex items-center gap-2 mb-6 text-sm'>
                            <div className='font-medium text-gray-900'>
                                1 unshipped order
                            </div>
                        </div>

                        <div className='flex flex-col gap-6'>
                            {/* Re-using Orderpagecard here since the mock data is an unshipped item */}
                            <Orderpagecard />
                        </div>
                    </div>
                )}

            </div>
        </div>

        <Footer />
    </div>
  )
}