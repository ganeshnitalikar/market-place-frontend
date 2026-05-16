import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { productService } from '../../services/product.service';
import { formatCurrency, PLACEHOLDER_IMG } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';

const SellerProducts = () => {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['seller-products', page],
    queryFn: () => productService.getSellerProducts({ page, limit: 12 }),
    select: (res) => res.data.data,
  });

  const { mutate: deleteProduct } = useMutation({
    mutationFn: productService.delete,
    onSuccess: () => {
      toast.success('Product deleted');
      queryClient.invalidateQueries(['seller-products']);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to delete'),
  });

  if (isLoading) return <PageSpinner />;

  const products = data?.products || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Products ({data?.pagination?.total || 0})</h1>
        <Link to="/seller/products/new" className="btn-primary">+ Add Product</Link>
      </div>

      {products.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-gray-500 mb-4">No products yet</p>
          <Link to="/seller/products/new" className="btn-primary">Add Your First Product</Link>
        </div>
      ) : (
        <>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Product</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Price</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Stock</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images?.[0]?.url || PLACEHOLDER_IMG}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                          onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                        />
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                          <p className="text-xs text-gray-400">{product.category?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{formatCurrency(product.price)}</td>
                    <td className="px-6 py-4">
                      <span className={`font-medium ${product.stock <= 5 ? 'text-red-600' : 'text-gray-900'}`}>
                        {product.stock}
                      </span>
                      {product.stock <= 5 && product.stock > 0 && (
                        <span className="ml-1 text-xs text-red-500">Low!</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${product.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link to={`/products/${product._id}`} className="text-gray-500 hover:text-primary-600 transition-colors">
                          View
                        </Link>
                        <Link to={`/seller/products/${product._id}/edit`} className="text-primary-600 hover:underline">
                          Edit
                        </Link>
                        <button
                          onClick={() => {
                            if (window.confirm('Delete this product?')) deleteProduct(product._id);
                          }}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={data?.pagination?.pages || 1} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};

export default SellerProducts;
