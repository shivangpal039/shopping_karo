import React from 'react'

export const RecentOrdersTable = () => {
  const recentOrders = [
    { id: "#ORD-7032", customer: "Sarah Jenkins", date: "Sep 5, 2026", status: "Pending", amount: "$124.00" },
    { id: "#ORD-7031", customer: "Michael Chen", date: "Sep 5, 2026", status: "Shipped", amount: "$899.99" },
    { id: "#ORD-7030", customer: "David Miller", date: "Sep 4, 2026", status: "Delivered", amount: "$45.50" },
    { id: "#ORD-7029", customer: "Emma Wilson", date: "Sep 4, 2026", status: "Shipped", amount: "$210.00" },
    { id: "#ORD-7028", customer: "James Rodriguez", date: "Sep 3, 2026", status: "Delivered", amount: "$56.00" },
  ];

  // Helper function to style the status pill
  const getStatusStyle = (status) => {
    switch(status) {
        case 'Pending': return 'bg-amber-100 text-amber-700';
        case 'Shipped': return 'bg-blue-100 text-blue-700';
        case 'Delivered': return 'bg-green-100 text-green-700';
        default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className='bg-white rounded-xl border border-gray-200 shadow-sm h-full flex flex-col overflow-hidden'>
        <div className='p-5 border-b border-gray-200 flex justify-between items-center'>
            <h2 className='text-lg font-semibold text-gray-900'>Recent Orders</h2>
            <button className='text-sm font-medium text-gray-600 hover:text-black'>View All</button>
        </div>

        <div className='overflow-x-auto'>
            <table className='w-full text-left text-sm'>
                <thead className='bg-gray-50 text-gray-500'>
                    <tr>
                        <th className='px-5 py-3 font-medium'>Order ID</th>
                        <th className='px-5 py-3 font-medium'>Customer</th>
                        <th className='px-5 py-3 font-medium'>Date</th>
                        <th className='px-5 py-3 font-medium'>Status</th>
                        <th className='px-5 py-3 font-medium text-right'>Total</th>
                        <th className='px-5 py-3 font-medium text-center'>Action</th>
                    </tr>
                </thead>
                <tbody className='divide-y divide-gray-100'>
                    {recentOrders.map((order, index) => (
                        <tr key={index} className='hover:bg-gray-50 transition-colors'>
                            <td className='px-5 py-4 font-medium text-gray-900'>{order.id}</td>
                            <td className='px-5 py-4 text-gray-600'>{order.customer}</td>
                            <td className='px-5 py-4 text-gray-500'>{order.date}</td>
                            <td className='px-5 py-4'>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}>
                                    {order.status}
                                </span>
                            </td>
                            <td className='px-5 py-4 font-medium text-gray-900 text-right'>{order.amount}</td>
                            <td className='px-5 py-4 text-center'>
                                <button className='text-blue-600 hover:underline font-medium text-sm'>
                                    {order.status === 'Pending' ? 'Fulfill' : 'Details'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}