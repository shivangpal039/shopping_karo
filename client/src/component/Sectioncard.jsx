import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Sectioncard = ({ title, image }) => {   
  return (
    <Link 
      to={`/category/${title}`}
      className='w-[320px] h-[96%] border-2 rounded-2xl shrink-0 flex flex-col overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer'
    >
        {/* Header with Category Title */}
        <div className='flex justify-between items-center p-4 bg-amber-500 text-white'>
            <div>
                <p className='font-semibold capitalize'>
                    {title}
                </p>
            </div>
            <div>
                <ChevronRight size={20} />
            </div>
        </div>

        {/* Category Image */}
        <div className='w-full flex-1'>
            <img 
              src={image} 
              alt={title} 
              className='w-full h-full object-cover'
            />
        </div>

    </Link>
  )
}