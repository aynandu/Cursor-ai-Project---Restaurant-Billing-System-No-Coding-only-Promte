import React, { useState, useEffect } from 'react';
import { getMonthlySales } from '../utils/localStorage';

const SalesReport = () => {
  const [salesData, setSalesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchSalesReport();
  }, [selectedMonth, selectedYear]);

  const fetchSalesReport = () => {
    try {
      setLoading(true);
      const data = getMonthlySales(selectedMonth, selectedYear);
      setSalesData(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch sales report:', err);
      setLoading(false);
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        <p className="mt-4 text-gray-600">Loading sales report...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-gray-800">Monthly Sales Report</h2>

      <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-4 md:mb-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-4 md:mb-6">
          <div className="flex-1">
            <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
            >
              {months.map((month, index) => (
                <option key={index} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 md:p-6 rounded-lg">
            <h3 className="text-base md:text-lg font-semibold mb-2">Total Sales</h3>
            <p className="text-2xl md:text-3xl font-bold">₹{salesData?.totalSales?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 md:p-6 rounded-lg">
            <h3 className="text-base md:text-lg font-semibold mb-2">Total Orders</h3>
            <p className="text-2xl md:text-3xl font-bold">{salesData?.totalOrders || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 md:p-6 rounded-lg">
            <h3 className="text-base md:text-lg font-semibold mb-2">Average Order</h3>
            <p className="text-2xl md:text-3xl font-bold">
              ₹{salesData?.totalOrders > 0
                ? (salesData.totalSales / salesData.totalOrders).toFixed(2)
                : '0.00'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
        <h3 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">Order Details</h3>
        {salesData?.orders?.length > 0 ? (
          <div className="overflow-x-auto">
            <div className="min-w-full inline-block align-middle">
              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {salesData.orders.map((order) => (
                  <div key={order.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 mx-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <p className="text-sm font-semibold text-gray-700">{order.id.substring(0, 8)}...</p>
                      </div>
                      <p className="text-lg font-bold text-orange-600">₹{order.total.toFixed(2)}</p>
                    </div>
                    <div className="mb-2">
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="text-sm text-gray-700">{new Date(order.date).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Items</p>
                      <p className="text-sm text-gray-700">
                        {order.items.map((item, idx) => (
                          <span key={idx}>
                            {item.name} ({item.quantity})
                            {idx < order.items.length - 1 && ', '}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Desktop Table View */}
              <table className="hidden md:table w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Order ID</th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Items</th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {salesData.orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{order.id.substring(0, 8)}...</td>
                      <td className="px-4 py-3 text-gray-700">
                        {new Date(order.date).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {order.items.map((item, idx) => (
                          <span key={idx}>
                            {item.name} ({item.quantity})
                            {idx < order.items.length - 1 && ', '}
                          </span>
                        ))}
                      </td>
                      <td className="px-4 py-3 font-semibold text-orange-600">
                        ₹{order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p className="text-base md:text-lg">No orders found for this period</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesReport;

