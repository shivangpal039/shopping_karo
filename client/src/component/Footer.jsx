import React from 'react'
import { Globe } from 'lucide-react'

export const Footer = () => {
  // Simple function for the "Back to top" button
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full flex flex-col mt-8">
      
      {/* 1. Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className="w-full bg-slate-700 hover:bg-slate-600 text-white py-4 text-sm font-medium transition-colors"
      >
        Back to top
      </button>

      {/* 2. Main Links Section */}
      <div className="w-full bg-slate-800 text-white py-12 px-4 flex justify-center">
        <div className="max-w-6xl w-full grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Column 1 */}
          <div>
            <h3 className="font-bold mb-4 text-base">Get to Know Us</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">About Shopping Karo</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Press Releases</a></li>
              <li><a href="#" className="hover:underline">Shopping Karo Science</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-bold mb-4 text-base">Connect with Us</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Facebook</a></li>
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">Instagram</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-bold mb-4 text-base">Make Money with Us</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Sell on Shopping Karo</a></li>
              <li><a href="#" className="hover:underline">Protect and Build Your Brand</a></li>
              <li><a href="#" className="hover:underline">Shopping Karo Global Selling</a></li>
              <li><a href="#" className="hover:underline">Become an Affiliate</a></li>
              <li><a href="#" className="hover:underline">Fulfilment by Shopping Karo</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-bold mb-4 text-base">Let Us Help You</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li><a href="/account" className="hover:underline">Your Account</a></li>
              <li><a href="#" className="hover:underline">Returns Centre</a></li>
              <li><a href="#" className="hover:underline">100% Purchase Protection</a></li>
              <li><a href="#" className="hover:underline">Shopping Karo App Download</a></li>
              <li><a href="#" className="hover:underline">Help</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. Logo and Settings Divider */}
      <div className="w-full bg-slate-800 border-t border-slate-700 py-8 flex flex-col md:flex-row justify-center items-center gap-6">
        <div className="text-2xl font-bold text-white tracking-wide">
          Shopping<span className="text-amber-500">Karo</span>
        </div>
        
        <div className="flex gap-4">
          <button className="flex items-center gap-2 border border-gray-500 rounded-sm py-1.5 px-3 text-sm text-gray-300 hover:text-white">
            <Globe size={16} />
            English
          </button>
          <button className="border border-gray-500 rounded-sm py-1.5 px-3 text-sm text-gray-300 hover:text-white">
            ₹ INR - Indian Rupee
          </button>
          <button className="border border-gray-500 rounded-sm py-1.5 px-3 text-sm text-gray-300 hover:text-white">
            🇮🇳 India
          </button>
        </div>
      </div>

      {/* 4. Bottom Legal Bar */}
      <div className="w-full bg-slate-900 text-gray-400 py-8 flex flex-col items-center gap-2 text-xs">
        <ul className="flex flex-wrap justify-center gap-4 mb-2">
          <li><a href="#" className="hover:underline">Conditions of Use & Sale</a></li>
          <li><a href="#" className="hover:underline">Privacy Notice</a></li>
          <li><a href="#" className="hover:underline">Interest-Based Ads</a></li>
        </ul>
        <p>© 2024-{new Date().getFullYear()}, ShoppingKaro.com, Inc. or its affiliates</p>
      </div>

    </footer>
  )
}