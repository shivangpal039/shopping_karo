import React from 'react'
import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'
import { 
    Package, 
    ShieldCheck, 
    MapPin, 
    CreditCard, 
    HeadphonesIcon, 
    Heart,
    Wallet,
    Award,
    MessageSquare,
    Store,
    Truck,
    LogOut
} from 'lucide-react'
import { Link } from 'react-router-dom'

export const Youraccount = () => {
  // 1. Standard Customer Account Options
  const customerOptions = [
    {
      title: "Your Orders",
      to:'/order',
      description: "Track, return, or buy things again",
      icon: <Package size={32} className="text-blue-600" />
    },
    {
      title: "Login & Security",
      description: "Edit login, name, and mobile number",
      icon: <ShieldCheck size={32} className="text-blue-600" />
    },
    {
      title: "Your Addresses",
      description: "Edit addresses for orders and gifts",
      icon: <MapPin size={32} className="text-blue-600" />
    },
    {
      title: "Payment Options",
      description: "Edit or add payment methods",
      icon: <CreditCard size={32} className="text-blue-600" />
    },
    {
      title: "Wallet & Balance",
      description: "View your store credit and gift cards",
      icon: <Wallet size={32} className="text-blue-600" />
    },
    {
      title: "Memberships & Subscriptions",
      description: "Manage your premium memberships",
      icon: <Award size={32} className="text-blue-600" />
    },
    {
      title: "Buyer/Seller Messages",
      description: "View messages from sellers and support",
      icon: <MessageSquare size={32} className="text-blue-600" />
    },
    {
      title: "Your Wishlists",
      to: "/wishlist",
      description: "View, modify, and share your lists",
      icon: <Heart size={32} className="text-blue-600" />
    },
    {
      title: "Customer Service",
      description: "Browse self-service options and help articles",
      icon: <HeadphonesIcon size={32} className="text-blue-600" />
    }
  ];

  // 2. Partner & Business Logins
  const partnerOptions = [
    {
      title: "Seller Hub Login",
      description: "Manage your storefront, inventory, and sales",
      icon: <Store size={32} className="text-amber-600" />,
      borderColor: "border-amber-200 hover:border-amber-400",
      bgColor: "hover:bg-amber-50",
      to :"/add-role",
      role:"seller"
    },
    {
      title: "Delivery Partner Portal",
      description: "Access your delivery routes, earnings, and schedule",
      icon: <Truck size={32} className="text-green-600" />,
      borderColor: "border-green-200 hover:border-green-400",
      bgColor: "hover:bg-green-50",
      to:"/add-role",
      role:"deliverypartner"
    }
  ];

  return (
    <div className='w-full min-h-screen bg-white flex flex-col'>
        <Header />
        
        {/* Main Content Area */}
        <div className='w-full flex justify-center flex-grow py-10 px-4'>
            <div className='max-w-5xl w-full'>
                
                {/* --- Section 1: Customer Account --- */}
                <h1 className='text-3xl font-semibold mb-6 text-gray-900'>
                    Your Account
                </h1>

                {/* Customer Dashboard Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12'>
                    {customerOptions.map((option, index) => (
                        <div 
                            key={index}
                            className='flex items-start gap-4 p-5 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md'
                        >
                            <div className='mt-1 flex-shrink-0'>
                                {option.icon}
                            </div>
                            <Link
                            to={option.to}
                            className='flex flex-col'>
                                <h2 className='text-lg font-medium text-gray-900'>
                                    {option.title}
                                </h2>
                                <p className='text-sm text-gray-500 mt-1 leading-snug'>
                                    {option.description}
                                </p>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* --- Section 2: Partner & Business Accounts --- */}
                <div className='border-t border-gray-200 pt-10'>
                    <h2 className='text-2xl font-semibold mb-6 text-gray-900'>
                        Business & Partner Accounts
                    </h2>
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                        {partnerOptions.map((option, index) => (
                            <Link
                                to={option.to}
                                state={{role:option.role}}
                                key={index}
                                className={`flex items-start gap-4 p-5 border rounded-lg cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md ${option.borderColor} ${option.bgColor}`}
                            >
                                <div className='mt-1 flex-shrink-0'>
                                    {option.icon}
                                </div>
                                <div className='flex flex-col'>
                                    <h2 className='text-lg font-medium text-gray-900'>
                                        {option.title}
                                    </h2>
                                    <p className='text-sm text-gray-600 mt-1 leading-snug'>
                                        {option.description}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* --- Section 3: Logout Action --- */}
                <div className='mt-12 pt-8 border-t border-gray-200 flex justify-center pb-8'>
                     <button className='flex items-center gap-2 text-red-600 hover:bg-red-50 px-6 py-2.5 border border-red-200 rounded-lg font-medium transition-colors shadow-sm'>
                         <LogOut size={18} />
                         Sign Out securely
                     </button>
                </div>

            </div>
        </div>

        <Footer />
    </div>
  )
}