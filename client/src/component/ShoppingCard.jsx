import React, { useRef } from 'react'
import { BaggageClaim, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import defaultImage from "../assets/zMEn3yNP3v-kelvinator-kwt-a650lg-washing-machine-491604435-i-2-1200wx1200h.avif"



export const ShoppingCard = ({
  id, 
  productName, 
  price,
  discription, 
  image = defaultImage, // Can be a string or array of images
}) => {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  // Ensure images is always an array to map safely
  const imageList = Array.isArray(image) ? image : [image || defaultImage];

  const slide = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth; 
      sliderRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <div className='w-[400px] h-[480px] border-2 rounded-2xl p-4 flex flex-col shrink-0 bg-white hover:shadow-lg transition-shadow duration-300 overflow-hidden'>
        
        {/* Title & Price Section */}
        <div className='flex justify-between items-start gap-2 mb-2'>
            <Link to={`/product/${id}`} className='font-semibold text-lg text-gray-800 line-clamp-1 hover:underline'>
                {productName}
            </Link>
            <span className='font-bold text-lg text-gray-950 whitespace-nowrap'>
                ₹{price}
            </span>
        </div>

        <div
        className='text-black text-xl font-bold'
        >
          {discription}
        </div>

        {/* Image Slider Section */}
        <div className='relative w-full flex-1 py-2 group min-h-0 bg-gray-50 rounded-xl border border-gray-100'>
            
            {/* Left Button (Only show if multiple images exist) */}
            {imageList.length > 1 && (
              <button 
                onClick={() => slide('left')}
                className='absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 border shadow-md p-1.5 rounded-full text-gray-600 hover:text-black hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer'
              >
                <ChevronLeft size={20} />
              </button>
            )}

            {/* The actual scrolling container */}
            <div
              ref={sliderRef} 
              className='w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
            >
                {imageList.map((imgSrc, index) => (
                    <img 
                      key={index}
                      src={imgSrc} 
                      alt={`${productName} view ${index + 1}`} 
                      className='w-full h-full object-contain shrink-0 snap-center p-2'
                    />
                ))}
            </div>

            {/* Right Button (Only show if multiple images exist) */}
            {imageList.length > 1 && (
              <button 
                onClick={() => slide('right')}
                className='absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 border shadow-md p-1.5 rounded-full text-gray-600 hover:text-black hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer'
              >
                <ChevronRight size={20} />
              </button>
            )}
        </div>

        {/* Buttons Section */}
        <div className='flex justify-between items-center gap-3 mt-4 shrink-0'>
            <button 
                onClick={() => navigate('/checkout')}
                className='flex-1 h-12 border-2 border-amber-500 rounded-xl flex justify-center items-center gap-2 text-gray-800 bg-amber-400 hover:bg-amber-500 transition-colors cursor-pointer'
            >
                <span className="font-medium">Buy now</span>
                <ShoppingBag size={18} />
            </button>

            <button 
                onClick={() => navigate('/cart')}
                className='flex-1 h-12 border-2 border-black bg-black text-white rounded-xl flex justify-center items-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer'
            >
                <span className="font-medium">Add to cart</span>
                <BaggageClaim size={18} />
            </button>
        </div>

    </div>
  )
}