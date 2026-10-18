import React from 'react';
import { Header } from './Header';

export const Checkout = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
    <Header />
    <main className="max-w-4xl mx-auto w-full p-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      
      <div className="bg-white p-6 rounded-xl shadow-sm mb-4 border border-gray-200">
        <h2 className="font-semibold text-lg border-b pb-2 mb-4">1. Delivery Address</h2>
        <p className="text-gray-600">House No. 114, Near Geeta Nagar Crossing, Kanpur, UP</p>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm mb-4 border border-gray-200">
        <h2 className="font-semibold text-lg border-b pb-2 mb-4">2. Payment Method</h2>
        <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="pay" defaultChecked /> Cash on Delivery (COD)
        </label>
      </div>
      
      <button className="w-full bg-amber-400 hover:bg-amber-500 font-bold py-3 rounded-lg mt-4 shadow-sm transition-colors">
        Place Order
      </button>
    </main>
  </div>
);