import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminService } from '../../services/admin.service';
import { formatDate } from '../../utils/formatters';
import { PageSpinner } from '../../components/common/Spinner';
import Pagination from '../../components/common/Pagination';
import useDebounce from '../../hooks/useDebounce';

const AdminUsers = () => {
  const [page, setPage] = useState(1);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page, role, debouncedSearch],
    queryFn: () => adminService.getUsers({ page, limit: 20, role: role || undefined, search: debouncedSearch || undefined }),
    select: (res) => res.data.data,
  });

  const { mutate: toggleStatus } = useMutation({
    mutationFn: adminService.toggleUserStatus,
    onSuccess: (res) => {
      toast.success(res.data.message);
      queryClient.invalidateQueries(['admin-users']);
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed'),
  });

  if (isLoading) return <PageSpinner />;

  const users = data?.users || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">User Management ({data?.pagination?.total || 0})</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input-field flex-1"
        />
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} className="input-field w-40">
          <option value="">All Roles</option>
          <option value="buyer">Buyers</option>
          <option value="seller">Sellers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">User</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Role</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Joined</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
              <th className="text-right px-6 py-3 font-medium text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-xs flex-shrink-0">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`badge capitalize ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-800'
                    : user.role === 'seller' ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-700'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{formatDate(user.createdAt)}</td>
                <td className="px-6 py-4">
                  <span className={`badge ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {user.isActive ? 'Active' : 'Banned'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {user.role !== 'admin' && (
                    <button
                      onClick={() => toggleStatus(user._id)}
                      className={`text-sm font-medium hover:underline ${user.isActive ? 'text-red-500' : 'text-green-600'}`}
                    >
                      {user.isActive ? 'Ban' : 'Activate'}
                    </button>
                  )}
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

export default AdminUsers;
