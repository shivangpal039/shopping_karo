import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export const StatCard = ({ title, value, icon, trend, trendValue, isPositive }) => {
  return (
    <div className='bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between h-full'>
        <div className='flex justify-between items-start'>
            <div className='text-gray-500 text-sm font-medium'>{title}</div>
            <div className='p-2 bg-amber-50 text-amber-600 rounded-lg'>
                {icon}
            </div>
        </div>
        
        <div className='mt-4'>
            <h3 className='text-2xl font-bold text-gray-900'>{value}</h3>
            <div className={`flex items-center gap-1 mt-1 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span className='font-medium'>{trendValue}%</span>
                <span className='text-gray-400 font-normal ml-1'>{trend}</span>
            </div>
        </div>
    </div>
  )
}