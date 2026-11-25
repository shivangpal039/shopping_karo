import React from 'react'
import { X, UploadCloud, Image as ImageIcon } from 'lucide-react'

import { createProduct } from '../api/produst.js';
import { useState } from 'react';


export const AddProductModal = ({ isOpen, onClose , onProductCreated }) => {
  // If the modal is not open, do not render anything
  if (!isOpen) return null;

  const [formData , setFormData] = useState({
        productName:"",
        category : "",
        brand : "",
        price : "",
        stock : "",
        image : "",
        description :"",
        sku :"",
  })

  const [imagePreview , setImagePreview] = useState(null);
  const [loading,setLoading] = useState(null);

  const handleChange = (e) =>{
    const {name , value} = e.target;
    setFormData((prev) =>({
        ...prev,
        [name] : value,
    }))
  }

  const handleImageChange = (e) =>{
    const file = e.target.file?.[0];
    if(file){
        setFormData((prev) =>({
            ...prev,
            image : file
        }))
        setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const payload = new FormData();
        Object.keys(formData).forEach((key) =>{
            if(formData[key] !== null && formData[key] !== ""){
                payload.append(key,formData[key])
            }
        });

        await createProduct(payload);

        if(onProductCreated) onProductCreated();
        onClose();
    } catch (error) {
        console.log('falied to create product',error) 
    }
    finally {
        setLoading(false)
    }
  }

  return (
    // Backdrop - covers the whole screen with a dark, blurred overlay
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200'>
        
        {/* Modal Container */}
        <div className='bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden'>
            
            {/* Header */}
            <div className='px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50'>
                <h2 className='text-xl font-semibold text-gray-900'>Add New Product</h2>
                <button 
                    onClick={onClose}
                    className='text-gray-400 hover:text-gray-700 hover:bg-gray-200 p-1.5 rounded-lg transition-colors'
                >
                    <X size={20} />
                </button>
            </div>

            {/* Scrollable Form Body */}
            <div className='p-6 overflow-y-auto flex-1'>
                <form className='flex flex-col gap-6'
                id='product-form'
                onSubmit={handleSubmit}
                >
                    
                    {/* Basic Info Section */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div className='flex flex-col gap-1 md:col-span-2'>
                            <label className='text-sm font-medium text-gray-700'>Product Name</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Wireless Noise-Cancelling Headphones" 
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow'
                                name="productName"
                                value={formData.productName}
                                onChange={handleChange}

                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Category</label>
                            <select className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none appearance-none bg-white'
                            name='category'
                            value={formData.category}
                            onChange={handleChange}
                            >
                                <option>Select a category...</option>
                                <option>Electronics</option>
                                <option>Clothing & Apparel</option>
                                <option>Home & Kitchen</option>
                                <option>Health & Beauty</option>
                            </select>
                        </div>

                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Brand (Optional)</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Sony" 
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none'
                                name='brand'
                                value={formData.brand}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Pricing and Inventory */}
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 pt-6'>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Price (₹)</label>
                            <input 
                                type="number" 
                                placeholder="0.00" 
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none'
                                name='price'
                                value={formData.price}
                                onChange={handleChange}
                            />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>Stock Quantity</label>
                            <input 
                                type="number" 
                                placeholder="0" 
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none'
                                name='stock'
                                value={formData.stock}
                                onChange={handleChange}
                            />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label className='text-sm font-medium text-gray-700'>SKU</label>
                            <input 
                                type="text" 
                                placeholder="e.g., EL-12345" 
                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none'
                            />
                        </div>
                    </div>

                    {/* Image Upload Area */}
                    {/* Image Upload Area */}
<div className='border-t border-gray-100 pt-6'>
  <label className='text-sm font-medium text-gray-700 mb-2 block'>Product Images</label>
  {/* Changed <div> to <label> and added overflow-hidden relative */}
  <label className='w-full h-40 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden'>
    {imagePreview ? (
      <img src={imagePreview} alt="Preview" className="w-full h-full object-contain p-2" />
    ) : (
      <>
        <UploadCloud size={32} className='text-gray-400 group-hover:text-amber-500 mb-2' />
        <p className='text-sm font-medium text-gray-700'>Click to upload or drag and drop</p>
        <p className='text-xs text-gray-500 mt-1'>SVG, PNG, JPG or GIF (max. 5MB)</p>
      </>
    )}
    {/* Hidden actual file input */}
    <input 
      type="file" 
      accept="image/*" 
      onChange={handleImageChange} 
      className="hidden" 
    />
  </label>
</div>

                    {/* Description */}
                    <div className='border-t border-gray-100 pt-6'>
                        <label className='text-sm font-medium text-gray-700 mb-1 block'>Product Description</label>
                        <textarea 
                            rows="4" 
                            placeholder="Describe your product's features, dimensions, and details..."
                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none resize-none'
                            name='description'
                            value={formData.description}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                </form>
            </div>

            {/* Footer Buttons */}
            <div className='px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3'>
                <button 
                    onClick={onClose}
                    className='px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm'
                >
                    Cancel
                </button>
                <button 
                    className='px-5 py-2 text-sm font-medium text-white bg-amber-500 border border-amber-600 rounded-lg hover:bg-amber-600 transition-colors shadow-sm flex items-center gap-2'
                    type='submit'
                    form='product-form'
                    disabled={loading}

                >
                    <ImageIcon size={16} />
                    {loading ? 'publishing.....' : 'published product'}
                </button>
            </div>

        </div>
    </div>
  )
}