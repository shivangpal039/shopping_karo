import React, { useState } from 'react'
import { X, AlertTriangle } from 'lucide-react'

export const ReportIssueModal = ({ isOpen, onClose }) => {
    const [selectedReason, setSelectedReason] = useState("");

    const reasons = [
        "Customer not reachable",
        "Address not found / Incorrect",
        "Customer refused delivery",
        "Package damaged",
        "Vehicle Breakdown / Accident"
    ];

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4 animate-in fade-in duration-200'>
            <div className='bg-white rounded-t-2xl md:rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col'>
                
                <div className='px-5 py-4 border-b border-gray-100 flex justify-between items-center'>
                    <h2 className='text-lg font-bold text-gray-900 flex items-center gap-2'>
                        <AlertTriangle className='text-red-500' /> Report Issue
                    </h2>
                    <button onClick={onClose} className='text-gray-400 hover:text-gray-700 p-1 bg-gray-100 rounded-full'>
                        <X size={20} />
                    </button>
                </div>

                <div className='p-5'>
                    <p className='text-sm font-medium text-gray-700 mb-3'>Why are you unable to deliver?</p>
                    
                    <div className='flex flex-col gap-2 mb-5'>
                        {reasons.map((reason, idx) => (
                            <label 
                                key={idx} 
                                className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors ${selectedReason === reason ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}
                            >
                                <input 
                                    type="radio" 
                                    name="issueReason" 
                                    value={reason}
                                    checked={selectedReason === reason}
                                    onChange={(e) => setSelectedReason(e.target.value)}
                                    className='w-4 h-4 text-red-500 focus:ring-red-500'
                                />
                                <span className='text-sm font-medium text-gray-800'>{reason}</span>
                            </label>
                        ))}
                    </div>

                    <textarea 
                        placeholder="Additional notes (optional)"
                        rows="2"
                        className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm mb-4'
                    ></textarea>

                    <button 
                        disabled={!selectedReason}
                        className='w-full bg-red-600 disabled:bg-gray-300 hover:bg-red-700 text-white py-3.5 rounded-xl font-bold transition-colors'
                    >
                        Submit Report
                    </button>
                </div>
            </div>
        </div>
    )
}