import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { orderService } from '../../services/order.service';
import { formatCurrency, formatDate, formatDateTime, ORDER_STATUS_COLORS } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Modal from '../../components/common/Modal';

const OrderDetail = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: () => orderService.getById(id),
    select: (res) => res.data.data.order,
  });

  const { mutate: cancelOrder, isPending } = useMutation({
    mutationFn: () => orderService.cancel(id, cancelReason),
    onSuccess: () => {
      toast.success('Order cancelled');
      setShowCancelModal(false);
      queryClient.invalidateQueries(['order', id]);
      queryClient.invalidateQueries(['buyer-orders']);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to cancel order'),
  });

  if (isLoading) return <PageSpinner />;
  if (!order) return <div className="text-center py-20 text-gray-500">Order not found</div>;

  const canCancel = order.orderStatus === 'pending';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Link to="/orders" className="text-primary-600 hover:underline text-sm">← My Orders</Link>
      </div>

      <div className="card p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{order.orderNumber}</h1>
            <p className="text-sm text-gray-500 mt-1">Placed on {formatDateTime(order.createdAt)}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`badge text-sm px-3 py-1 ${ORDER_STATUS_COLORS[order.orderStatus]}`}>
              {order.orderStatus}
            </span>
            {canCancel && (
              <button onClick={() => setShowCancelModal(true)} className="btn-danger text-sm py-1.5 px-3">
                Cancel Order
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="card p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Items</h2>
        <div className="space-y-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-gray-100" />
              <div className="flex-1">
                <Link to={`/products/${item.product}`} className="font-medium text-gray-900 hover:text-primary-600 text-sm">
                  {item.name}
                </Link>
                <p className="text-sm text-gray-500">Qty: {item.quantity} × {formatCurrency(item.price)}</p>
              </div>
              <span className="font-medium text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold">
          <span>Total</span>
          <span>{formatCurrency(order.totalAmount)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Shipping Address</h2>
          <div className="text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-900">{order.shippingAddress?.fullName}</p>
            <p>{order.shippingAddress?.phone}</p>
            <p>{order.shippingAddress?.addressLine1}</p>
            {order.shippingAddress?.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
            <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}</p>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Payment</h2>
          <div className="text-sm text-gray-600 space-y-2">
            <div className="flex justify-between">
              <span>Method</span>
              <span className="font-medium text-gray-900 uppercase">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Status</span>
              <span className={`badge ${order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {order.paymentStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {order.statusHistory?.length > 0 && (
        <div className="card p-6 mt-6">
          <h2 className="font-semibold text-gray-900 mb-4">Order Timeline</h2>
          <div className="space-y-3">
            {order.statusHistory.map((h, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-900 capitalize">{h.status}</p>
                  <p className="text-xs text-gray-400">{formatDateTime(h.changedAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal isOpen={showCancelModal} onClose={() => setShowCancelModal(false)} title="Cancel Order">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Are you sure you want to cancel this order?</p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason (optional)</label>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              rows={3}
              className="input-field resize-none"
              placeholder="Tell us why you're cancelling..."
            />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowCancelModal(false)} className="btn-secondary flex-1">Keep Order</button>
            <button onClick={() => cancelOrder()} disabled={isPending} className="btn-danger flex-1">
              {isPending ? 'Cancelling...' : 'Cancel Order'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OrderDetail;
