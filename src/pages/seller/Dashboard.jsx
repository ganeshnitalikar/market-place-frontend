import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { orderService } from '../../services/order.service';
import { productService } from '../../services/product.service';
import { formatCurrency, formatDate, ORDER_STATUS_COLORS } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';

const StatCard = ({ title, value, sub, color = 'primary' }) => (
  <div className="card p-5">
    <p className="text-sm text-gray-500 font-medium">{title}</p>
    <p className={`text-2xl font-bold mt-1 text-${color}-600`}>{value}</p>
    {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
  </div>
);

const SellerDashboard = () => {
  const { data: orders, isLoading: loadingOrders } = useQuery({
    queryKey: ['seller-orders-dash'],
    queryFn: () => orderService.getSellerOrders({ limit: 5 }),
    select: (res) => res.data.data,
  });

  const { data: products, isLoading: loadingProducts } = useQuery({
    queryKey: ['seller-products-dash'],
    queryFn: () => productService.getSellerProducts({ limit: 1 }),
    select: (res) => res.data.data,
  });

  if (loadingOrders || loadingProducts) return <PageSpinner />;

  const recentOrders = orders?.orders || [];
  const totalOrders = orders?.pagination?.total || 0;
  const totalProducts = products?.pagination?.total || 0;

  const revenue = recentOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const pendingOrders = recentOrders.filter((o) => ['pending', 'confirmed', 'processing'].includes(o.orderStatus)).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Seller Dashboard</h1>
        <Link to="/seller/products/new" className="btn-primary">+ New Product</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Products" value={totalProducts} color="indigo" />
        <StatCard title="Total Orders" value={totalOrders} color="blue" />
        <StatCard title="Pending Orders" value={pendingOrders} color="yellow" sub="Need attention" />
        <StatCard title="Recent Revenue" value={formatCurrency(revenue)} color="green" sub="Last 5 orders" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/seller/orders" className="text-sm text-primary-600 hover:underline">View all</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-6">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <Link key={order._id} to={`/orders/${order._id}`} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 hover:opacity-75 transition-opacity">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{order.orderNumber}</p>
                    <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{formatCurrency(order.totalAmount)}</p>
                    <span className={`badge text-xs ${ORDER_STATUS_COLORS[order.orderStatus]}`}>{order.orderStatus}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            {[
              { to: '/seller/products/new', label: 'Add New Product', desc: 'List a new product for sale', icon: '📦' },
              { to: '/seller/products', label: 'Manage Products', desc: 'Edit or remove your listings', icon: '📋' },
              { to: '/seller/orders', label: 'View Orders', desc: 'See and update order statuses', icon: '🛒' },
            ].map((action) => (
              <Link key={action.to} to={action.to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <span className="text-2xl">{action.icon}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{action.label}</p>
                  <p className="text-xs text-gray-500">{action.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
