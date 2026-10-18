import React, { useState } from 'react'
import { 
    LayoutDashboard, 
    Package, 
    ShoppingCart, 
    TrendingUp, 
    Settings,
    Bell,
    Plus,
    Search,
    DollarSign,
    ShoppingBag,
    Users,
    Activity
} from 'lucide-react'

// Make sure these paths match where you saved the component files!
import { StatCard } from './StatCard.jsx'
import { BestSellerCard } from './BestSellerCard.jsx'
import { InventoryStatusCard } from './InventoryStatusCard.jsx'
import { RecentOrdersTable } from './RecentOrdersTable.jsx'
import { AddProductModal } from './AddProductModal.jsx'

export const SellerDashboard = () => {
  // State to control the Add Product modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className='w-full min-h-screen bg-gray-50 flex font-sans'>
        
        {/* ======================= */}
        {/* SIDEBAR NAVIGATION      */}
        {/* ======================= */}
        <aside className='w-64 bg-white border-r border-gray-200 hidden md:flex flex-col'>
            <div className='h-16 flex items-center px-6 border-b border-gray-200'>
                <span className='text-xl font-bold text-amber-600'>SellerHub</span>
            </div>
            
            <nav className='flex-1 py-4 flex flex-col gap-1 px-3'>
                <a href="#" className='flex items-center gap-3 px-3 py-2 bg-amber-50 text-amber-700 rounded-lg font-medium'>
                    <LayoutDashboard size={20} /> Dashboard
                </a>
                <a href="#" className='flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors'>
                    <Package size={20} /> Inventory
                </a>
                <a href="#" className='flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors'>
                    <ShoppingCart size={20} /> Orders
                </a>
                <a href="#" className='flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors'>
                    <TrendingUp size={20} /> Analytics
                </a>
            </nav>

            <div className='p-4 border-t border-gray-200'>
                <a href="#" className='flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors'>
                    <Settings size={20} /> Settings
                </a>
            </div>
        </aside>

        {/* ======================= */}
        {/* MAIN CONTENT AREA       */}
        {/* ======================= */}
        <main className='flex-1 flex flex-col'>
            
            {/* Top Header */}
            <header className='h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6'>
                <div className='relative w-96 hidden lg:block'>
                    <Search className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' size={18} />
                    <input 
                        type="text" 
                        placeholder="Search orders, products, or customers..." 
                        className='w-full pl-10 pr-4 py-2 text-sm bg-gray-100 border-none rounded-lg focus:ring-2 focus:ring-amber-500 outline-none'
                    />
                </div>
                
                <div className='flex items-center gap-4 ml-auto'>
                    <button className='relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors'>
                        <Bell size={20} />
                        <span className='absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white'></span>
                    </button>
                    
                    {/* Add Product Button (Opens Modal) */}
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className='flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer'
                    >
                        <Plus size={18} /> Add New Product
                    </button>
                    
                    <div className='w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm ml-2 cursor-pointer'>
                        JS
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <div className='p-6 flex-1 overflow-y-auto'>
                <div className='max-w-7xl mx-auto'>
                    
                    <div className='mb-6'>
                        <h1 className='text-2xl font-semibold text-gray-900'>Store Overview</h1>
                        <p className='text-sm text-gray-500'>Here's what's happening with your store today.</p>
                    </div>

                    {/* 1. TOP STATS ROW */}
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
                        <StatCard 
                            title="Total Revenue" 
                            value="$12,426.00" 
                            icon={<DollarSign size={20} />} 
                            trend="vs last week" 
                            trendValue={14.5} 
                            isPositive={true} 
                        />
                        <StatCard 
                            title="Total Orders" 
                            value="384" 
                            icon={<ShoppingBag size={20} />} 
                            trend="vs last week" 
                            trendValue={8.2} 
                            isPositive={true} 
                        />
                        <StatCard 
                            title="Total Visitors" 
                            value="8,234" 
                            icon={<Users size={20} />} 
                            trend="vs last week" 
                            trendValue={2.4} 
                            isPositive={false} 
                        />
                        <StatCard 
                            title="Conversion Rate" 
                            value="4.6%" 
                            icon={<Activity size={20} />} 
                            trend="vs last week" 
                            trendValue={1.1} 
                            isPositive={true} 
                        />
                    </div>

                    {/* 2. MIDDLE ROW: CHARTS & BEST SELLERS */}
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6'>
                        
                        {/* Sales Chart Box */}
                        <div className='lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-5 h-80 flex flex-col'>
                            <div className='flex justify-between items-center mb-4'>
                                <h2 className='text-lg font-semibold text-gray-900'>Revenue Overview</h2>
                                <select className='text-sm border border-gray-300 rounded-md px-2 py-1 outline-none'>
                                    <option>Last 7 days</option>
                                    <option>Last 30 days</option>
                                </select>
                            </div>
                            {/* A mock UI representation of a chart area */}
                            <div className='flex-1 flex items-end justify-between gap-2 pb-2 mt-4'>
                                {[40, 70, 45, 90, 65, 85, 110].map((height, i) => (
                                    <div key={i} className='w-full bg-amber-100 hover:bg-amber-300 transition-colors rounded-t-sm relative group' style={{ height: `${height}%` }}>
                                        <div className='opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded transition-opacity'>
                                            ${height * 12}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className='flex justify-between text-xs text-gray-400 mt-2 border-t border-gray-100 pt-2'>
                                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                            </div>
                        </div>

                        {/* Best Selling Product */}
                        <div className='h-80'>
                            <BestSellerCard />
                        </div>
                    </div>

                    {/* 3. BOTTOM ROW: INVENTORY & RECENT ORDERS */}
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                        
                        {/* Inventory Status */}
                        <div className='h-[420px]'>
                            <InventoryStatusCard />
                        </div>

                        {/* Recent Orders Table */}
                        <div className='lg:col-span-2 h-[420px]'>
                            <RecentOrdersTable />
                        </div>
                        
                    </div>

                </div>
            </div>
        </main>

        {/* Add Product Modal Overlay */}
        <AddProductModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
        />

    </div>
  )
}