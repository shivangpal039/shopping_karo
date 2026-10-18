import React from 'react'
import { ShoppingCart, Search, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Header = () => {
  return (
    <header className='sticky top-0 z-50 shrink-0 w-full bg-slate-900 h-[100px] flex items-center px-4 gap-4 sm:gap-6 text-white'>
        
        {/* 1. Logo Section */}
        <Link
        to="/dashboard"
        className="flex-shrink-0 text-2xl font-bold tracking-wide border border-transparent p-1 rounded transition-all">
          Shopping<span className="text-amber-500">Karo</span>
        </Link>

        {/* 2. Deliver To (Optional, gives that Amazon feel) */}
        <button className="hidden md:flex items-center gap-1 hover:border-white border border-transparent p-1 rounded transition-all">
            <MapPin size={20} className="mt-2" />
            <div className="flex flex-col text-left">
                <span className="text-[11px] text-gray-300 leading-3">Deliver to</span>
                <span className="text-sm font-bold leading-4">India</span>
            </div>
        </button>

        {/* 3. Search Bar Section */}
        <div className='flex-1 flex h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amber-500'>
            <input
             type="search" 
             placeholder='Search ShoppingKaro'
             className='w-full h-full px-4 text-black outline-none bg-amber-50'
            />
            <button className='w-12 h-full bg-amber-500 hover:bg-amber-600 flex justify-center items-center text-black transition-colors'>
                <Search size={20} />
            </button>
        </div>

        {/* 4. Right Side Navigation Tools */}
        <div className='flex items-center gap-2 sm:gap-4 flex-shrink-0'>
            
            <Link to="/account" className="flex flex-col text-left hover:border-white border border-transparent p-1 rounded transition-all">
                
                <span className="text-[11px] leading-3">Hello, sign in</span>
                <span className="text-sm font-bold leading-4">Account & Lists</span>
            </Link>

            <Link to="/order" className="hidden sm:flex flex-col text-left hover:border-white border border-transparent p-1 rounded transition-all">
                <span className="text-[11px] leading-3">Returns</span>
                <span className="text-sm font-bold leading-4">& Orders</span>
            </Link>

            <Link to="/cart" className="flex items-end gap-1 hover:border-white border border-transparent p-1 rounded transition-all relative">
                <div className="relative">
                    <ShoppingCart size={28} />
                    <span className="absolute -top-2 left-3 bg-amber-500 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        2
                    </span>
                </div>
                <span className="hidden sm:block text-sm font-bold mt-auto pb-1">Cart</span>
            </Link>

        </div>
    </header>
  )
}