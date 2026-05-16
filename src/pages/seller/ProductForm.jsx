import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { productService } from '../../services/product.service';
import { categoryService } from '../../services/category.service';
import { PageSpinner } from '../../components/common/Spinner';

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { isActive: true, stock: 0 },
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
    select: (res) => res.data.data.categories,
  });

  const { data: product, isLoading } = useQuery({
    queryKey: ['product-edit', id],
    queryFn: () => productService.getById(id),
    select: (res) => res.data.data.product,
    enabled: isEdit,
  });

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        description: product.description,
        price: product.price,
        comparePrice: product.comparePrice,
        category: product.category?._id,
        stock: product.stock,
        tags: product.tags?.join(', '),
        isActive: product.isActive,
      });
    }
  }, [product, reset]);

  const buildFormData = (data) => {
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'images') {
        if (v && v.length) Array.from(v).forEach((f) => fd.append('images', f));
      } else if (k === 'tags') {
        // Split comma-separated string into individual entries so multer parses as array
        const tagList = typeof v === 'string'
          ? v.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
          : [];
        tagList.forEach((tag) => fd.append('tags', tag));
      } else if (k === 'comparePrice') {
        // Only append if a real positive number
        if (v !== undefined && v !== null && v !== '' && Number(v) > 0) fd.append(k, v);
      } else if (v !== undefined && v !== null && v !== '') {
        fd.append(k, v);
      }
    });
    return fd;
  };

  const { mutate: create, isPending: creating } = useMutation({
    mutationFn: (data) => productService.create(buildFormData(data)),
    onSuccess: () => {
      toast.success('Product created!');
      queryClient.invalidateQueries(['seller-products']);
      navigate('/seller/products');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to create product'),
  });

  const { mutate: update, isPending: updating } = useMutation({
    mutationFn: (data) => productService.update(id, buildFormData(data)),
    onSuccess: () => {
      toast.success('Product updated!');
      queryClient.invalidateQueries(['seller-products']);
      queryClient.invalidateQueries(['product', id]);
      navigate('/seller/products');
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Failed to update product'),
  });

  if (isEdit && isLoading) return <PageSpinner />;

  const isPending = creating || updating;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>

      <form onSubmit={handleSubmit((data) => isEdit ? update(data) : create(data))} className="space-y-6">
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Basic Information</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input
              {...register('name', { required: 'Name is required', minLength: { value: 3, message: 'Min 3 characters' } })}
              className="input-field"
              placeholder="Enter product name"
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              {...register('description', { required: 'Description is required', minLength: { value: 20, message: 'Min 20 characters' } })}
              rows={5}
              className="input-field resize-none"
              placeholder="Describe your product in detail..."
            />
            {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select {...register('category', { required: 'Category is required' })} className="input-field">
              <option value="">Select a category</option>
              {categories?.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
            {errors.category && <p className="text-xs text-red-600 mt-1">{errors.category.message}</p>}
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Pricing & Stock</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price (₹) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('price', { required: 'Price is required', min: { value: 0, message: 'Must be positive' } })}
                className="input-field"
                placeholder="0.00"
              />
              {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Compare Price (₹) <span className="text-gray-400 font-normal">(optional)</span></label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('comparePrice')}
                className="input-field"
                placeholder="Original price"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
            <input
              type="number"
              min="0"
              {...register('stock', { required: 'Stock is required', min: { value: 0, message: 'Cannot be negative' } })}
              className="input-field"
              placeholder="Available quantity"
            />
            {errors.stock && <p className="text-xs text-red-600 mt-1">{errors.stock.message}</p>}
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Images</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Images {!isEdit && '*'} <span className="text-gray-400 font-normal">(max 5 images)</span>
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              {...register('images', !isEdit ? { required: 'At least one image required' } : {})}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            />
            {errors.images && <p className="text-xs text-red-600 mt-1">{errors.images.message}</p>}
            {isEdit && <p className="text-xs text-gray-400 mt-1">Upload new images to replace existing ones</p>}
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Additional</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags <span className="text-gray-400 font-normal">(comma separated)</span></label>
            <input
              {...register('tags')}
              className="input-field"
              placeholder="electronics, smartphone, android"
            />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register('isActive')} id="isActive" className="text-primary-600" />
            <label htmlFor="isActive" className="text-sm text-gray-700">Active (visible to buyers)</label>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/seller/products')} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={isPending} className="btn-primary flex-1">
            {isPending ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
