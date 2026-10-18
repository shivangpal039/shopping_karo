import React, { useState } from 'react'
import { 
    MapPin, Navigation2, Phone, CheckCircle2, Clock, Wallet, Package, 
    Bell, Menu, ChevronRight, Map, AlertTriangle, XCircle, Target
} from 'lucide-react'

// Import your newly created modals
import { OtpVerificationModal } from './OtpVerificationModal'
import { ReportIssueModal } from './ReportIssueModal'

export const DeliveryDashboard = () => {
  const [isOnline, setIsOnline] = useState(true);
  
  // State for modals
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);

  return (
    <div className='w-full min-h-screen bg-gray-100 font-sans pb-20 md:pb-0 flex flex-col md:flex-row relative'>
        
        {/* ======================= */}
        {/* SIDEBAR (Desktop Only)  */}
        {/* ======================= */}
        <aside className='w-64 bg-emerald-900 text-white hidden md:flex flex-col h-screen sticky top-0'>
            {/* Same sidebar as before */}
            <div className='h-16 flex items-center px-6 border-b border-emerald-800'>
                <span className='text-xl font-bold flex items-center gap-2'>
                    <Navigation2 className='text-emerald-400' /> FlexDelivery
                </span>
            </div>
            <nav className='flex-1 py-6 flex flex-col gap-2 px-4'>
                <a href="#" className='flex items-center gap-3 px-4 py-3 bg-emerald-800 rounded-xl font-medium text-white'>
                    <Map size={20} className='text-emerald-400' /> Active Route
                </a>
                <a href="#" className='flex items-center gap-3 px-4 py-3 text-emerald-100 hover:bg-emerald-800/50 rounded-xl font-medium transition-colors'>
                    <Package size={20} /> My Deliveries
                </a>
                <a href="#" className='flex items-center gap-3 px-4 py-3 text-emerald-100 hover:bg-emerald-800/50 rounded-xl font-medium transition-colors'>
                    <Wallet size={20} /> Earnings
                </a>
            </nav>
        </aside>

        {/* ======================= */}
        {/* MAIN CONTENT AREA       */}
        {/* ======================= */}
        <main className='flex-1 flex flex-col max-w-2xl mx-auto md:max-w-none md:mx-0 w-full'>
            
            {/* Mobile/Desktop Header */}
            <header className='bg-white px-4 py-3 shadow-sm sticky top-0 z-10 flex justify-between items-center md:px-8'>
                <div className='flex items-center gap-3'>
                    <button className='md:hidden text-gray-600 p-1'>
                        <Menu size={24} />
                    </button>
                    <div className='flex flex-col'>
                        <span className='font-bold text-gray-900'>Hi, Rahul</span>
                        <span className='text-xs text-gray-500'>Kanpur, Uttar Pradesh</span>
                    </div>
                </div>

                <div className='flex items-center gap-3'>
                    {/* New SOS Button */}
                    <button className='flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-bold shadow-sm hover:bg-red-200 transition-colors'>
                        <AlertTriangle size={16} /> <span className='hidden sm:inline'>SOS</span>
                    </button>

                    {/* Online/Offline Toggle */}
                    <div className='flex items-center gap-2 bg-gray-100 p-1 rounded-full border border-gray-200 hidden xs:flex'>
                        <button 
                            onClick={() => setIsOnline(false)}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${!isOnline ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
                        >
                            Offline
                        </button>
                        <button 
                            onClick={() => setIsOnline(true)}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${isOnline ? 'bg-emerald-500 text-white shadow-sm' : 'text-gray-500'}`}
                        >
                            Online
                        </button>
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <div className='p-4 md:p-8 flex-1'>
                
                {/* 1. Stats Row */}
                <div className='grid grid-cols-2 md:grid-cols-4 gap-3 mb-3'>
                    <div className='bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col'>
                        <span className='text-gray-500 text-xs font-medium uppercase'>Today's Earnings</span>
                        <span className='text-xl font-bold text-gray-900 mt-1'>₹850</span>
                    </div>
                    <div className='bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col'>
                        <span className='text-gray-500 text-xs font-medium uppercase'>Deliveries</span>
                        <span className='text-xl font-bold text-gray-900 mt-1'>12 / 18</span>
                    </div>
                    {/* ... other stats omitted for brevity ... */}
                </div>

                {/* NEW: Incentive Tracker */}
                <div className='bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-4 text-white shadow-md mb-6 flex justify-between items-center'>
                    <div className='flex items-center gap-3'>
                        <div className='bg-white/20 p-2 rounded-lg'>
                            <Target size={24} className='text-white' />
                        </div>
                        <div>
                            <p className='font-bold'>Daily Bonus Alert!</p>
                            <p className='text-xs text-emerald-100'>Complete 3 more deliveries today to unlock a ₹150 bonus.</p>
                        </div>
                    </div>
                </div>

                {/* 2. Active Delivery */}
                <h2 className='text-lg font-bold text-gray-900 mb-3'>Current Delivery</h2>
                <div className='bg-white rounded-2xl border border-emerald-200 shadow-md mb-8 overflow-hidden'>
                    <div className='bg-emerald-50 px-5 py-3 border-b border-emerald-100 flex justify-between items-center'>
                        <span className='font-bold text-emerald-800 flex items-center gap-2'>
                            <Clock size={16} /> Deliver by 7:30 PM
                        </span>
                        <span className='text-sm font-medium text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded'>COD: ₹1,299</span>
                    </div>
                    
                    <div className='p-5'>
                        {/* Address Timeline */}
                        <div className='relative pl-6 border-l-2 border-dashed border-gray-300 ml-3 mb-6 flex flex-col gap-6'>
                            <div className='relative'>
                                <div className='absolute -left-[35px] top-0 bg-emerald-500 p-1 rounded-full'>
                                    <MapPin size={14} className='text-white' />
                                </div>
                                <h3 className='text-xs font-bold text-emerald-600 uppercase'>Dropoff (Current)</h3>
                                <p className='text-base text-gray-900 font-bold'>Block C, Kakadeo</p>
                                <p className='text-sm text-gray-500'>House No. 114, Near Geeta Nagar Crossing, Kanpur</p>
                            </div>
                        </div>

                        {/* UPDATED: Actions (3 buttons instead of 2) */}
                        <div className='grid grid-cols-3 gap-2 mt-4'>
                            <button className='flex flex-col justify-center items-center gap-1 bg-gray-50 hover:bg-gray-100 text-gray-800 py-3 rounded-xl font-medium border border-gray-200 transition-colors'>
                                <Phone size={20} className='text-blue-600' /> 
                                <span className='text-xs'>Call</span>
                            </button>
                            <button className='flex flex-col justify-center items-center gap-1 bg-gray-50 hover:bg-gray-100 text-gray-800 py-3 rounded-xl font-medium border border-gray-200 transition-colors'>
                                <Navigation2 size={20} className='text-emerald-600' /> 
                                <span className='text-xs'>Map</span>
                            </button>
                            {/* Opens the Report Issue Modal */}
                            <button 
                                onClick={() => setIsIssueModalOpen(true)}
                                className='flex flex-col justify-center items-center gap-1 bg-red-50 hover:bg-red-100 text-red-700 py-3 rounded-xl font-medium border border-red-100 transition-colors'
                            >
                                <XCircle size={20} /> 
                                <span className='text-xs'>Issue</span>
                            </button>
                        </div>

                        {/* UPDATED: Verify & Deliver Button */}
                        <button 
                            onClick={() => setIsOtpModalOpen(true)}
                            className='w-full mt-3 bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 transition-colors shadow-sm'
                        >
                            <CheckCircle2 size={22} /> Verify & Deliver
                        </button>
                    </div>
                </div>

                {/* 3. Upcoming Route / Queue */}
                <div className='flex justify-between items-end mb-3'>
                    <h2 className='text-lg font-bold text-gray-900'>Up Next in Queue</h2>
                    <span className='text-sm text-emerald-600 font-medium'>6 packages left</span>
                </div>
                
                <div className='flex flex-col gap-3'>
                    {/* Item 1 */}
                    <div className='bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex justify-between items-center cursor-pointer'>
                        <div className='flex gap-4 items-center'>
                            <div className='bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center text-gray-500 font-bold'>2</div>
                            <div>
                                <p className='font-bold text-gray-900'>Civil Lines</p>
                                <p className='text-xs text-gray-500'>Prepaid • Small Package</p>
                            </div>
                        </div>
                        <ChevronRight className='text-gray-400' />
                    </div>
                </div>

            </div>
        </main>
        
        {/* Mobile Bottom Nav */}
        <div className='md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-3 pb-safe z-40'>
            {/* Same mobile nav */}
            <button className='flex flex-col items-center gap-1 text-emerald-600'>
                <Map size={24} />
                <span className='text-[10px] font-bold'>Route</span>
            </button>
            <button className='flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600'>
                <Package size={24} />
                <span className='text-[10px] font-medium'>History</span>
            </button>
        </div>

        {/* ======================= */}
        {/* RENDER MODALS HERE      */}
        {/* ======================= */}
        <OtpVerificationModal 
            isOpen={isOtpModalOpen} 
            onClose={() => setIsOtpModalOpen(false)} 
        />
        
        <ReportIssueModal 
            isOpen={isIssueModalOpen} 
            onClose={() => setIsIssueModalOpen(false)} 
        />

    </div>
  )
}