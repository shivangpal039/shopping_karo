import React, { useState } from 'react'
import { X, ShieldCheck } from 'lucide-react'

export const OtpVerificationModal = ({ isOpen, onClose }) => {
    const [otp, setOtp] = useState("");

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200'>
            <div className='bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col'>
                
                <div className='px-5 py-4 border-b border-gray-100 flex justify-between items-center'>
                    <h2 className='text-lg font-bold text-gray-900 flex items-center gap-2'>
                        <ShieldCheck className='text-emerald-500' /> Verify Delivery
                    </h2>
                    <button onClick={onClose} className='text-gray-400 hover:text-gray-700 p-1 bg-gray-100 rounded-full'>
                        <X size={20} />
                    </button>
                </div>

                <div className='p-6 flex flex-col items-center text-center'>
                    <p className='text-sm text-gray-600 mb-6'>
                        Ask the customer for the 4-digit delivery PIN sent to their mobile number.
                    </p>
                    
                    {/* OTP Input */}
                    <input 
                        type="number" 
                        maxLength={4}
                        placeholder="• • • •"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className='text-center text-3xl font-bold tracking-[0.5em] w-48 py-3 border-b-2 border-gray-300 focus:border-emerald-500 focus:outline-none mb-6'
                    />

                    <button className='w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl font-bold text-lg transition-colors'>
                        Confirm & Complete
                    </button>
                    
                    <button className='mt-4 text-sm font-medium text-emerald-600 hover:underline'>
                        Resend PIN to Customer
                    </button>
                </div>
            </div>
        </div>
    )
}