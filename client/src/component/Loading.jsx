import React from 'react'

export const Loading = () => {
  return (
    <div
    className='flex flex-col items-center justify-center min-h-screen'
    >

        <div
        className='w-12 h-12 border-t-4 rounded-full animate-spin border-indigo-500'
        >
            
        </div>

        <div>
            loading...
        </div>

        <div
        className='flex gap-4'
        >
            <div
            className='w-4 h-4 bg-indigo-500 rounded-full animate-bounce'
            >
            </div>
            <div
            className='w-4 h-4 bg-indigo-500 rounded-full animate-bounce'
            >
            </div>
            <div
            className='w-4 h-4 bg-indigo-500 rounded-full animate-bounce'
            >
            </div>

        </div>

        <div
        className='w-4 h-4 rounded-full animate-ping bg-amber-600'
        >

        </div>
        

    </div>
  )
}
