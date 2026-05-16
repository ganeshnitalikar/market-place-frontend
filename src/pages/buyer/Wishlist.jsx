import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { wishlistService } from '../../services/wishlist.service';
import { cartService } from '../../services/cart.service';
import { useWishlistStore } from '../../store/wishlistStore';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency, PLACEHOLDER_IMG } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import StarRating from '../../components/common/StarRating';

const Wishlist = () => {
  const queryClient = useQueryClient();
  const { toggle, setWishlist } = useWishlistStore();
  const { setCart } = useCartStore();

  const { data: products, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => wishlistService.get(),
    select: (res) => {
      const prods = res.data.data.wishlist?.products || [];
      setWishlist(prods);
      return prods;
    },
  });

  const { mutate: remove } = useMutation({
    mutationFn: (productId) => wishlistService.remove(productId),
    onSuccess: (_, productId) => {
      toggle(productId);
      queryClient.invalidateQueries(['wishlist']);
      toast.success('Removed from wishlist');
    },
  });

  const { mutate: addToCart } = useMutation({
    mutationFn: (productId) => cartService.add(productId, 1),
    onSuccess: ({ data }, productId) => {
      setCart(data.data.cart);
      remove(productId);
      toast.success('Moved to cart');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to add to cart'),
  });

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist ({products?.length || 0})</h1>

      {!products?.length ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">💝</p>
          <p className="text-gray-500 mb-4">Your wishlist is empty</p>
          <Link to="/" className="btn-primary">Discover Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product._id} className="card overflow-hidden group">
              <div className="relative">
                <Link to={`/products/${product._id}`}>
                  <img
                    src={product.images?.[0]?.url || PLACEHOLDER_IMG}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                  />
                </Link>
                <button
                  onClick={() => remove(product._id)}
                  className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm text-red-500 hover:scale-110 transition-transform"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div className="p-4">
                <Link to={`/products/${product._id}`} className="text-sm font-medium text-gray-900 hover:text-primary-600 line-clamp-2">
                  {product.name}
                </Link>
                <StarRating rating={product.ratings} size="sm" />
                <p className="font-bold text-gray-900 mt-1">{formatCurrency(product.price)}</p>
                <button
                  onClick={() => addToCart(product._id)}
                  disabled={product.stock === 0}
                  className="mt-2 w-full btn-primary text-sm py-1.5 disabled:opacity-50"
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Move to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
