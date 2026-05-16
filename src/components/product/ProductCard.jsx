import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { cartService } from '../../services/cart.service';
import { wishlistService } from '../../services/wishlist.service';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { formatCurrency, PLACEHOLDER_IMG } from '../../utils/formatters';
import StarRating from '../common/StarRating';
import useAuth from '../../hooks/useAuth';

const EyeIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);


const ProductCard = ({ product }) => {
  const { isAuthenticated, isBuyer } = useAuth();
  const { isInCart, setCart } = useCartStore();
  const { isInWishlist, toggle } = useWishlistStore();
  const inCart = isInCart(product._id);
  const inWishlist = isInWishlist(product._id);

  const { mutate: addToCart, isPending: addingToCart } = useMutation({
    mutationFn: () => cartService.add(product._id, 1),
    onSuccess: ({ data }) => {
      setCart(data.data.cart);
      toast.success('Added to cart');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to add to cart'),
  });

  const { mutate: toggleWishlist, isPending: togglingWishlist } = useMutation({
    mutationFn: () =>
      inWishlist ? wishlistService.remove(product._id) : wishlistService.add(product._id),
    onSuccess: () => {
      toggle(product._id);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
    },
  });

  const discount =
    product.comparePrice && product.comparePrice > product.price
      ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
      : 0;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover hover:border-gray-200 flex flex-col">
      {/* ── Image Section ── */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <Link to={`/products/${product._id}`} tabIndex={-1}>
          <img
            src={product.images?.[0]?.url || PLACEHOLDER_IMG}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
            loading="lazy"
            onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
          />
        </Link>

        {/* Gradient overlay — darkens bottom on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Quick View button */}
        <Link
          to={`/products/${product._id}`}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-bold px-4 py-2 rounded-xl shadow-lg border border-white/60 hover:bg-white whitespace-nowrap z-10"
        >
          <EyeIcon />
          Quick View
        </Link>

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-3 left-3">
            <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-1 rounded-lg shadow-sm">
              -{discount}%
            </span>
          </div>
        )}

        {/* New badge */}
        {!discount && product.numReviews < 100 && (
          <div className="absolute top-3 left-3">
            <span className="bg-emerald-500 text-white text-[11px] font-bold px-2 py-1 rounded-lg shadow-sm">
              NEW
            </span>
          </div>
        )}

        {/* Out of stock overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="bg-white text-gray-800 text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist button */}
        {isBuyer && (
          <button
            onClick={(e) => {
              e.preventDefault();
              if (!togglingWishlist) toggleWishlist();
            }}
            disabled={togglingWishlist}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-3 right-3 p-2 rounded-xl shadow-md transition-all duration-200 hover:scale-110 active:scale-95 z-10 ${
              inWishlist
                ? 'bg-rose-500 text-white shadow-rose-200'
                : 'bg-white/90 backdrop-blur-sm text-gray-400 hover:text-rose-500 hover:bg-white'
            }`}
          >
            <svg
              className="w-4 h-4"
              fill={inWishlist ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={inWishlist ? 0 : 2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        )}
      </div>

      {/* ── Info Section ── */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category chip */}
        {product.category?.name && (
          <span className="text-[11px] font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md w-fit mb-1.5">
            {product.category.name}
          </span>
        )}

        {/* Name */}
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 hover:text-primary-600 transition-colors leading-snug mb-auto">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <StarRating rating={product.ratings} size="sm" />
          <span className="text-xs text-gray-400 font-medium">
            ({Number(product.numReviews).toLocaleString('en-IN')})
          </span>
        </div>

        {/* Price row — gradient price text */}
        <div className="flex items-baseline gap-2 mt-2.5">
          <span className="text-base font-extrabold bg-gradient-to-r from-primary-600 to-violet-600 bg-clip-text text-transparent">
            {formatCurrency(product.price)}
          </span>
          {discount > 0 && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.comparePrice)}
            </span>
          )}
          {discount >= 20 && (
            <span className="text-[11px] font-bold text-emerald-600 ml-auto">
              Save {formatCurrency(product.comparePrice - product.price)}
            </span>
          )}
        </div>

        {/* Stock indicator */}
        {product.stock > 0 && product.stock <= 10 && (
          <p className="text-[11px] text-amber-600 font-medium mt-1">
            Only {product.stock} left!
          </p>
        )}

        {/* Add to Cart */}
        {isBuyer && (
          <button
            onClick={() => !inCart && !addingToCart && addToCart()}
            disabled={product.stock === 0 || addingToCart}
            className={`mt-3 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              inCart
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                : product.stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-600 to-violet-600 text-white hover:from-primary-700 hover:to-violet-700 hover:shadow-md hover:-translate-y-px active:translate-y-0'
            }`}
          >
            {inCart ? (
              <span className="flex items-center justify-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                In Cart
              </span>
            ) : addingToCart ? (
              'Adding...'
            ) : (
              '+ Add to Cart'
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
