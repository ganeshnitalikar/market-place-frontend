import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '../../services/order.service';
import { formatCurrency, formatDate, ORDER_STATUS_COLORS } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';

const STATUS_TABS = ['All', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const Orders = () => {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['buyer-orders', status, page],
    queryFn: () => orderService.getBuyerOrders({ status: status || undefined, page, limit: 10 }),
    select: (res) => res.data.data,
  });

  if (isLoading) return <PageSpinner />;

  const orders = data?.orders || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => { setStatus(tab === 'All' ? '' : tab); setPage(1); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              (tab === 'All' && !status) || status === tab
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab === 'All' ? 'All Orders' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-4">No orders found</p>
          <Link to="/" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{order.orderNumber}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{formatDate(order.createdAt)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${ORDER_STATUS_COLORS[order.orderStatus]}`}>
                    {order.orderStatus}
                  </span>
                  <span className="font-bold text-gray-900">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-1 mb-3">
                {order.items.slice(0, 4).map((item, i) => (
                  <img key={i} src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg bg-gray-100 flex-shrink-0" />
                ))}
                {order.items.length > 4 && (
                  <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-500 flex-shrink-0">
                    +{order.items.length - 4}
                  </div>
                )}
              </div>

              <Link to={`/orders/${order._id}`} className="text-sm text-primary-600 font-medium hover:underline">
                View Details →
              </Link>
            </div>
          ))}

          <Pagination currentPage={page} totalPages={data?.pagination?.pages || 1} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
};

export default Orders;
