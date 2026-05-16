import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services/admin.service';
import { formatCurrency, formatDate, ORDER_STATUS_COLORS } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';

const AdminOrders = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', page, status],
    queryFn: () => adminService.getOrders({ page, limit: 20, status: status || undefined }),
    select: (res) => res.data.data,
  });

  if (isLoading) return <PageSpinner />;

  const orders = data?.orders || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Orders ({data?.pagination?.total || 0})</h1>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {['All', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
          <button
            key={s}
            onClick={() => { setStatus(s === 'All' ? '' : s); setPage(1); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              (s === 'All' && !status) || status === s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {s === 'All' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Order #</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Buyer</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Seller</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Amount</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Date</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map((order) => (
              <tr key={order._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <Link to={`/orders/${order._id}`} className="font-medium text-primary-600 hover:underline">
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-700">{order.buyer?.name}</td>
                <td className="px-6 py-4 text-gray-700">{order.seller?.name}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{formatCurrency(order.totalAmount)}</td>
                <td className="px-6 py-4 text-gray-500">{formatDate(order.createdAt)}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${ORDER_STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={data?.pagination?.pages || 1} onPageChange={setPage} />
    </div>
  );
};

export default AdminOrders;
