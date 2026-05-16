import { Link, useLocation } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';

const OrderSuccess = () => {
  const location = useLocation();
  const orders = location.state?.orders || [];

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Order Placed Successfully!</h1>
      <p className="mt-2 text-gray-500">Thank you for your purchase. You'll receive updates about your order.</p>

      {orders.length > 0 && (
        <div className="mt-8 space-y-4 text-left">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{order.orderNumber}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{order.items.length} item(s)</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{formatCurrency(order.totalAmount)}</p>
                  <span className="badge bg-yellow-100 text-yellow-800 mt-1">Pending</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 mt-8 justify-center">
        <Link to="/orders" className="btn-secondary">View Orders</Link>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
