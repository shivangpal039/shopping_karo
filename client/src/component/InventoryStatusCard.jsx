import React from 'react'
import { AlertCircle } from 'lucide-react'

export const InventoryStatusCard = () => {
  // Mock data for inventory issues
  const inventoryAlerts = [
    { id: 1, name: "Logitech MX Master 3S", stock: 0, status: "Out of Stock" },
    { id: 2, name: "Mechanical Keyboard Switch Set", stock: 4, status: "Low Stock" },
    { id: 3, name: "USB-C Hub Multiport Adapter", stock: 12, status: "Low Stock" },
    { id: 4, name: "Desk Mat Large (Black)", stock: 0, status: "Out of Stock" },
  ];

  return (
    <div className='bg-white p-5 rounded-xl border border-gray-200 shadow-sm h-full flex flex-col'>
        <div className='flex items-center gap-2 mb-6'>
            <AlertCircle size={20} className='text-red-500' />
            <h2 className='text-lg font-semibold text-gray-900'>Inventory Alerts</h2>
        </div>

        <div className='flex-1 flex flex-col gap-4 overflow-y-auto'>
            {inventoryAlerts.map((item) => (
                <div key={item.id} className='flex items-center justify-between p-3 border border-gray-100 rounded-lg bg-gray-50'>
                    <div className='flex flex-col'>
                        <span className='font-medium text-gray-900 text-sm'>{item.name}</span>
                        <span className={`text-xs font-semibold mt-1 ${item.stock === 0 ? 'text-red-500' : 'text-amber-600'}`}>
                            {item.stock} in stock • {item.status}
                        </span>
                    </div>
                    <button className='px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors'>
                        Restock
                    </button>
                </div>
            ))}
        </div>
        
        <button className='mt-4 w-full py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors'>
            Manage Inventory
        </button>
    </div>
  )
}