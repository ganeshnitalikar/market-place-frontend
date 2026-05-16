import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { orderService } from '../../services/order.service';
import { formatCurrency, formatDate, ORDER_STATUS_COLORS } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';
import Modal from '../../components/common/Modal';

const VALID_TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped'],
  shipped: ['delivered'],
};

const STATUS_LABELS = {
  confirmed: 'Confirm Order',
  processing: 'Mark Processing',
  shipped: 'Mark Shipped',
  delivered: 'Mark Delivered',
  cancelled: 'Cancel',
};

const SellerOrders = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [updateModal, setUpdateModal] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['seller-orders', page, statusFilter],
    queryFn: () => orderService.getSellerOrders({ page, limit: 10, status: statusFilter || undefined }),
    select: (res) => res.data.data,
  });

  const { mutate: updateStatus, isPending } = useMutation({
    mutationFn: ({ id, orderStatus, cancelReason }) => orderService.updateStatus(id, { orderStatus, cancelReason }),
    onSuccess: () => {
      toast.success('Order status updated');
      setUpdateModal(null);
      queryClient.invalidateQueries(['seller-orders']);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to update status'),
  });

  if (isLoading) return <PageSpinner />;

  const orders = data?.orders || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {['All', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
          <button
            key={s}
            onClick={() => { setStatusFilter(s === 'All' ? '' : s); setPage(1); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              (s === 'All' && !statusFilter) || statusFilter === s
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {s === 'All' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="card p-16 text-center text-gray-500">No orders found</div>
      ) : (
        <>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Order</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Customer</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Items</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Amount</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => {
                  const nextStatuses = VALID_TRANSITIONS[order.orderStatus] || [];
                  return (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <Link to={`/orders/${order._id}`} className="font-medium text-primary-600 hover:underline">
                          {order.orderNumber}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">{formatDate(order.createdAt)}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{order.buyer?.name}</td>
                      <td className="px-6 py-4 text-gray-700">{order.items?.length} item(s)</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{formatCurrency(order.totalAmount)}</td>
                      <td className="px-6 py-4">
                        <span className={`badge ${ORDER_STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {nextStatuses.length > 0 && (
                          <button
                            onClick={() => setUpdateModal({ order, nextStatuses })}
                            className="text-sm text-primary-600 font-medium hover:underline"
                          >
                            Update
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={data?.pagination?.pages || 1} onPageChange={setPage} />
        </>
      )}

      <Modal isOpen={!!updateModal} onClose={() => setUpdateModal(null)} title="Update Order Status">
        {updateModal && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Order: <strong>{updateModal.order.orderNumber}</strong></p>
            <div className="space-y-2">
              {updateModal.nextStatuses.map((s) => (
                <div key={s}>
                  {s === 'cancelled' && (
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cancel Reason</label>
                      <textarea
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        rows={2}
                        className="input-field resize-none"
                        placeholder="Reason for cancellation..."
                      />
                    </div>
                  )}
                  <button
                    onClick={() => updateStatus({ id: updateModal.order._id, orderStatus: s, cancelReason })}
                    disabled={isPending}
                    className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                      s === 'cancelled' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'btn-primary'
                    }`}
                  >
                    {isPending ? 'Updating...' : STATUS_LABELS[s]}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SellerOrders;
