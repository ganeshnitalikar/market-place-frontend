import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { categoryService } from '../../services/category.service';
import { PageSpinner } from '../../components/common/Spinner';
import Modal from '../../components/common/Modal';

const CategoryForm = ({ onSubmit, isPending, onCancel, defaultValues }) => {
  const { data: allCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
    select: (res) => res.data.data.categories,
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });

  const onFormSubmit = (data) => {
    const fd = new FormData();
    fd.append('name', data.name);
    if (data.description) fd.append('description', data.description);
    if (data.parent) fd.append('parent', data.parent);
    if (data.image?.[0]) fd.append('image', data.image[0]);
    onSubmit(fd);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
        <input
          {...register('name', { required: 'Category name is required' })}
          className="input-field"
          placeholder="e.g. Electronics"
        />
        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          {...register('description')}
          rows={2}
          className="input-field resize-none"
          placeholder="Optional description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Parent Category</label>
        <select {...register('parent')} className="input-field">
          <option value="">None (top-level)</option>
          {allCategories?.filter((c) => !defaultValues?._id || c._id !== defaultValues._id).map((cat) => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
        <input
          type="file"
          accept="image/*"
          {...register('image')}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
        />
        {defaultValues?.image?.url && (
          <img src={defaultValues.image.url} alt="" className="mt-2 h-16 w-16 object-cover rounded-lg" />
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={isPending} className="btn-primary flex-1">
          {isPending ? 'Saving...' : 'Save Category'}
        </button>
      </div>
    </form>
  );
};

const AdminCategories = () => {
  const queryClient = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [editCat, setEditCat] = useState(null);

  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
    select: (res) => res.data.data.categories,
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['categories'] });

  const { mutate: create, isPending: creating } = useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => { toast.success('Category created'); setShowAdd(false); invalidate(); },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to create'),
  });

  const { mutate: update, isPending: updating } = useMutation({
    mutationFn: ({ id, fd }) => categoryService.update(id, fd),
    onSuccess: () => { toast.success('Category updated'); setEditCat(null); invalidate(); },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to update'),
  });

  const { mutate: remove } = useMutation({
    mutationFn: categoryService.delete,
    onSuccess: () => { toast.success('Category deactivated'); invalidate(); },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed'),
  });

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categories ({categories?.length || 0})</h1>
        <button onClick={() => setShowAdd(true)} className="btn-primary">+ Add Category</button>
      </div>

      {categories?.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-5xl mb-4">🗂️</p>
          <p className="text-gray-500 mb-4">No categories yet. Add some so sellers can list products.</p>
          <button onClick={() => setShowAdd(true)} className="btn-primary">Add First Category</button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Category</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Slug</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Parent</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="text-right px-6 py-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {cat.image?.url ? (
                        <img src={cat.image.url} alt={cat.name} className="w-8 h-8 rounded object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs">
                          {cat.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <span className="font-medium text-gray-900">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-mono text-xs">{cat.slug}</td>
                  <td className="px-6 py-4 text-gray-500">{cat.parent?.name || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`badge ${cat.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {cat.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button onClick={() => setEditCat(cat)} className="text-primary-600 hover:underline text-sm">Edit</button>
                    {cat.isActive && (
                      <button
                        onClick={() => { if (window.confirm(`Deactivate "${cat.name}"?`)) remove(cat._id); }}
                        className="text-red-500 hover:underline text-sm"
                      >
                        Deactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Category">
        <CategoryForm onSubmit={create} isPending={creating} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editCat} onClose={() => setEditCat(null)} title="Edit Category">
        {editCat && (
          <CategoryForm
            defaultValues={editCat}
            onSubmit={(fd) => update({ id: editCat._id, fd })}
            isPending={updating}
            onCancel={() => setEditCat(null)}
          />
        )}
      </Modal>
    </div>
  );
};

export default AdminCategories;
