import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminService } from '../../services/admin.service';
import { formatCurrency, PLACEHOLDER_IMG } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';
import useDebounce from '../../hooks/useDebounce';

const AdminProducts = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', page, debouncedSearch],
    queryFn: () => adminService.getProducts({ page, limit: 20, search: debouncedSearch || undefined }),
    select: (res) => res.data.data,
  });

  const { mutate: toggleStatus } = useMutation({
    mutationFn: adminService.toggleProductStatus,
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries(['admin-products']);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed'),
  });

  if (isLoading) return <PageSpinner />;

  const products = data?.products || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Products ({data?.pagination?.total || 0})</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input-field max-w-sm"
        />
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Product</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Seller</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Price</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Stock</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
              <th className="text-right px-6 py-3 font-medium text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.images?.[0]?.url || PLACEHOLDER_IMG} className="w-10 h-10 rounded-lg object-cover bg-gray-100" onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }} />
                    <div>
                      <Link to={`/products/${product._id}`} className="font-medium text-gray-900 hover:text-primary-600 line-clamp-1">
                        {product.name}
                      </Link>
                      <p className="text-xs text-gray-400">{product.category?.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{product.seller?.name}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{formatCurrency(product.price)}</td>
                <td className="px-6 py-4 text-gray-700">{product.stock}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {product.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => toggleStatus(product._id)}
                    className={`text-sm font-medium hover:underline ${product.isActive ? 'text-red-500' : 'text-green-600'}`}
                  >
                    {product.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={data?.pagination?.pages || 1} onPageChange={setPage} />
    </div>
  );
};

export default AdminProducts;
