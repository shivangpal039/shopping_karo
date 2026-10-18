import React, { useState } from 'react'
import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'
import { useNavigate } from 'react-router-dom'
import { Trash2, ShoppingCart, Heart } from 'lucide-react'
import image from '../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif'

export const WishlistPage = () => {
  const navigate = useNavigate();
  
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: "Kelvinator 6.5 kg Fully Automatic Top Load Washing Machine",
      spec: "Model: KWT-A650LG | Color: Grey",
      price: 15490,
      originalPrice: 22990,
      inStock: true,
      image: image
    }
  ]);

  const removeItem = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  return (
    <div className='w-full min-h-screen bg-gray-100 flex flex-col font-sans'>
        <Header />
        
        <main className='flex-1 max-w-6xl mx-auto w-full p-4 md:p-8'>
            <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200'>
                <div className='flex justify-between items-center border-b border-gray-200 pb-4 mb-6'>
                    <h1 className='text-2xl font-bold text-gray-900 flex items-center gap-2'>
                        <Heart className='text-red-500' fill="currentColor" /> My Wishlist
                    </h1>
                    <span className='text-sm text-gray-500'>{wishlistItems.length} item(s)</span>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className='py-16 text-center flex flex-col items-center'>
                        <Heart size={48} className='text-gray-300 mb-4' />
                        <h2 className='text-xl font-semibold text-gray-800 mb-2'>Your Wishlist is empty</h2>
                        <p className='text-gray-500 text-sm mb-6'>Save items that catch your eye to easily find them later.</p>
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className='bg-amber-400 hover:bg-amber-500 text-black font-medium px-6 py-2.5 rounded-xl transition-colors cursor-pointer'
                        >
                            Explore Products
                        </button>
                    </div>
                ) : (
                    <div className='flex flex-col gap-6'>
                        {wishlistItems.map((item) => (
                            <div key={item.id} className='flex flex-col sm:flex-row gap-6 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0 items-center'>
                                <div className='w-full sm:w-32 h-32 flex-shrink-0 bg-gray-50 border border-gray-100 rounded-xl p-2 flex items-center justify-center'>
                                    <img src={item.image} alt={item.title} className='w-full h-full object-contain' />
                                </div>
                                
                                <div className='flex-1 flex flex-col justify-between w-full'>
                                    <div className='flex justify-between items-start gap-4'>
                                        <div>
                                            <h2 className='text-base font-semibold text-gray-900 line-clamp-2'>
                                                {item.title}
                                            </h2>
                                            <p className='text-xs text-gray-500 mt-1'>{item.spec}</p>
                                            <p className='text-xs font-semibold text-green-600 mt-1'>In Stock</p>
                                        </div>
                                        <span className='text-lg font-bold text-gray-950 whitespace-nowrap'>
                                            ₹{item.price.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    
                                    <div className='flex items-center justify-between mt-4 pt-4 border-t border-gray-50'>
                                        <button 
                                            onClick={() => navigate('/cart')}
                                            className='bg-amber-400 hover:bg-amber-500 text-black px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer'
                                        >
                                            <ShoppingCart size={16} /> Move to Cart
                                        </button>

                                        <button 
                                            onClick={() => removeItem(item.id)}
                                            className='text-red-500 hover:text-red-700 flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer'
                                        >
                                            <Trash2 size={16} /> Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>

        <Footer />
    </div>
  )
}