import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { cartService } from '../services/cart.service';
import { useCartStore } from '../store/cartStore';
import { formatCurrency, PLACEHOLDER_IMG } from '../utils/formatters';
import { PageSpinner } from '../components/common/Spinner';

const CartItem = ({ item, onUpdate, onRemove }) => {
  const { product, quantity, price } = item;

  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <img
        src={product?.images?.[0]?.url || PLACEHOLDER_IMG}
        alt={product?.name}
        className="w-20 h-20 object-cover rounded-lg bg-gray-100 flex-shrink-0"
        onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
      />
      <div className="flex-1 min-w-0">
        <Link to={`/products/${product?._id}`} className="font-medium text-gray-900 hover:text-primary-600 line-clamp-2 text-sm">
          {product?.name}
        </Link>
        <p className="text-sm text-gray-500 mt-0.5">{formatCurrency(price)} each</p>
        {product?.stock === 0 && (
          <span className="badge bg-red-100 text-red-700 mt-1">Out of stock</span>
        )}
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => onUpdate(product._id, quantity - 1)}
              disabled={quantity <= 1}
              className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40 transition-colors"
            >−</button>
            <span className="px-3 py-1 text-sm font-medium">{quantity}</span>
            <button
              onClick={() => onUpdate(product._id, quantity + 1)}
              disabled={quantity >= (product?.stock || 0)}
              className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40 transition-colors"
            >+</button>
          </div>
          <button onClick={() => onRemove(product._id)} className="text-xs text-red-500 hover:text-red-700 transition-colors">
            Remove
          </button>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-gray-900">{formatCurrency(price * quantity)}</p>
      </div>
    </div>
  );
};

const Cart = () => {
  const queryClient = useQueryClient();
  const setCart = useCartStore((s) => s.setCart);
  const clearCartStore = useCartStore((s) => s.clearCart);

  const { data: cartData, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: () => cartService.get(),
    select: (res) => res.data.data.cart,
    onSuccess: (cart) => setCart(cart),
  });

  const { mutate: updateItem } = useMutation({
    mutationFn: ({ productId, quantity }) => cartService.update(productId, quantity),
    onSuccess: ({ data }) => {
      setCart(data.data.cart);
      queryClient.setQueryData(['cart'], data);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to update'),
  });

  const { mutate: removeItem } = useMutation({
    mutationFn: (productId) => cartService.remove(productId),
    onSuccess: ({ data }) => {
      setCart(data.data.cart);
      queryClient.setQueryData(['cart'], data);
      toast.success('Item removed');
    },
  });

  const { mutate: clearAll } = useMutation({
    mutationFn: cartService.clear,
    onSuccess: () => {
      clearCartStore();
      queryClient.invalidateQueries(['cart']);
      toast.success('Cart cleared');
    },
  });

  if (isLoading) return <PageSpinner />;

  const cart = cartData;
  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some products to get started</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart ({items.length} items)</h1>
        <button onClick={() => clearAll()} className="text-sm text-red-500 hover:text-red-700 transition-colors">
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-6">
          {items.map((item) => (
            <CartItem
              key={item.product?._id}
              item={item}
              onUpdate={(productId, quantity) => updateItem({ productId, quantity })}
              onRemove={(productId) => removeItem(productId)}
            />
          ))}
        </div>

        <div>
          <div className="card p-6 sticky top-20">
            <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>{formatCurrency(cart?.totalAmount || 0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>{formatCurrency(cart?.totalAmount || 0)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full mt-4 text-center">
              Proceed to Checkout
            </Link>
            <Link to="/" className="block mt-3 text-center text-sm text-primary-600 hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
