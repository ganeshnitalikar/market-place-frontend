import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { productService } from '../services/product.service';
import { reviewService } from '../services/review.service';
import { cartService } from '../services/cart.service';
import { wishlistService } from '../services/wishlist.service';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import StarRating from '../components/common/StarRating';
import { PageSpinner } from '../components/common/Spinner';
import Pagination from '../components/common/Pagination';
import { formatCurrency, formatDate, ORDER_STATUS_COLORS, PLACEHOLDER_IMG } from '../utils/formatters';
import useAuth from '../hooks/useAuth';
import { useForm } from 'react-hook-form';

const ProductDetail = () => {
  const { id } = useParams();
  const { isBuyer } = useAuth();
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewPage, setReviewPage] = useState(1);
  const queryClient = useQueryClient();

  const { setCart, isInCart } = useCartStore();
  const { isInWishlist, toggle } = useWishlistStore();

  const { data: productData, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getById(id),
    select: (res) => res.data.data.product,
  });

  const { data: reviewData } = useQuery({
    queryKey: ['reviews', id, reviewPage],
    queryFn: () => reviewService.getByProduct(id, { page: reviewPage, limit: 5 }),
    select: (res) => res.data.data,
  });

  const { mutate: addToCart, isPending: addingToCart } = useMutation({
    mutationFn: () => cartService.add(id, qty),
    onSuccess: ({ data }) => {
      setCart(data.data.cart);
      toast.success('Added to cart');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to add to cart'),
  });

  const { mutate: toggleWishlist } = useMutation({
    mutationFn: () => isInWishlist(id) ? wishlistService.remove(id) : wishlistService.add(id),
    onSuccess: () => {
      toggle(id);
      toast.success(isInWishlist(id) ? 'Removed from wishlist' : 'Added to wishlist');
    },
  });

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm();
  const selectedRating = watch('rating', 0);

  const { mutate: submitReview, isPending: submittingReview } = useMutation({
    mutationFn: (data) => {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => fd.append(k, v));
      return reviewService.create(id, fd);
    },
    onSuccess: () => {
      toast.success('Review submitted!');
      reset();
      queryClient.invalidateQueries(['reviews', id]);
      queryClient.invalidateQueries(['product', id]);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to submit review'),
  });

  if (isLoading) return <PageSpinner />;
  if (!productData) return <div className="text-center py-20 text-gray-500">Product not found</div>;

  const product = productData;
  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <span>/</span>
        <Link to={`/?category=${product.category?._id}`} className="hover:text-primary-600">{product.category?.name}</Link>
        <span>/</span>
        <span className="text-gray-900 line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square">
            <img
              src={product.images[selectedImage]?.url || PLACEHOLDER_IMG}
              onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-primary-500' : 'border-gray-200'}`}
                >
                  <img src={img.url || PLACEHOLDER_IMG} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
            {isBuyer && (
              <button onClick={() => toggleWishlist()} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0">
                <svg className={`w-5 h-5 ${isInWishlist(id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} fill={isInWishlist(id) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 mt-2">
            <StarRating rating={product.ratings} size="md" />
            <span className="text-sm text-gray-500">{product.numReviews} reviews</span>
          </div>

          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-bold text-gray-900">{formatCurrency(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatCurrency(product.comparePrice)}</span>
                <span className="badge bg-green-100 text-green-800">{discount}% off</span>
              </>
            )}
          </div>

          <div className="mt-4">
            <span className={`badge ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <span>Sold by</span>
            <span className="font-medium text-gray-700">{product.seller?.name}</span>
          </div>

          {isBuyer && product.stock > 0 && (
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                >−</button>
                <span className="px-4 py-2 text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                >+</button>
              </div>
              <button
                onClick={() => addToCart()}
                disabled={addingToCart || isInCart(id)}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${isInCart(id) ? 'bg-green-50 text-green-700 border border-green-200' : 'btn-primary'}`}
              >
                {isInCart(id) ? '✓ Added to Cart' : addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Reviews</h2>

        {isBuyer && (
          <div className="card p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-4">Write a Review</h3>
            <form onSubmit={handleSubmit((data) => submitReview(data))} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <StarRating rating={selectedRating} size="lg" interactive onChange={(r) => setValue('rating', r)} />
                <input type="hidden" {...register('rating', { required: true, min: 1 })} />
                {errors.rating && <p className="text-xs text-red-600 mt-1">Please select a rating</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                <textarea
                  {...register('comment', { required: 'Comment is required', minLength: { value: 10, message: 'Min 10 characters' } })}
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Share your experience..."
                />
                {errors.comment && <p className="text-xs text-red-600 mt-1">{errors.comment.message}</p>}
              </div>
              <button type="submit" disabled={submittingReview} className="btn-primary">
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        )}

        {reviewData?.reviews?.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {reviewData?.reviews?.map((review) => (
              <div key={review._id} className="card p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-sm flex-shrink-0">
                    {review.buyer?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-900">{review.buyer?.name}</span>
                      {review.isVerifiedPurchase && (
                        <span className="badge bg-green-100 text-green-800">Verified Purchase</span>
                      )}
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                    <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
                    <p className="mt-1 text-xs text-gray-400">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
            <Pagination
              currentPage={reviewData?.pagination?.page || 1}
              totalPages={reviewData?.pagination?.pages || 1}
              onPageChange={setReviewPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
