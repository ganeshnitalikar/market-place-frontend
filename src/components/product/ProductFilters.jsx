import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/category.service';
import { DUMMY_CATEGORIES } from '../../data/dummyProducts';
import StarRating from '../common/StarRating';

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left mb-3 group"
      >
        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-700 transition-colors">
          {title}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="animate-fade-in">{children}</div>}
    </div>
  );
};

const ProductFilters = ({ filters, onChange }) => {
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      try {
        const res = await categoryService.getAll();
        return res.data.data.categories;
      } catch {
        return DUMMY_CATEGORIES;
      }
    },
    staleTime: 10 * 60 * 1000,
    initialData: DUMMY_CATEGORIES,
    retry: false,
  });

  const update = (key, value) => onChange({ ...filters, [key]: value, page: 1 });

  const activeCount = [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.rating > 0 ? filters.rating : null,
    filters.inStock ? filters.inStock : null,
  ].filter(Boolean).length;

  return (
    <aside className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-base">Filters</h2>
        {activeCount > 0 && (
          <button
            onClick={() =>
              onChange({
                page: 1, limit: 12, search: '', category: '', minPrice: '', maxPrice: '',
                rating: 0, inStock: false, sort: filters.sort,
              })
            }
            className="text-xs font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-2 py-1 rounded-lg transition-all flex items-center gap-1"
          >
            Clear ({activeCount})
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Categories */}
      <FilterSection title="Category">
        <div className="space-y-1">
          {[{ _id: '', name: 'All Categories' }, ...(categories || [])].map((cat) => (
            <label
              key={cat._id}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all duration-150 ${
                filters.category === cat._id
                  ? 'bg-primary-50 text-primary-700'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                  filters.category === cat._id
                    ? 'border-primary-600 bg-primary-600'
                    : 'border-gray-300'
                }`}
              >
                {filters.category === cat._id && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <input
                type="radio"
                name="category"
                className="sr-only"
                checked={filters.category === cat._id}
                onChange={() => update('category', cat._id)}
              />
              <span className={`text-sm font-medium ${filters.category === cat._id ? 'text-primary-700' : 'text-gray-700'}`}>
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-3">
          <div className="flex gap-2 items-center">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">₹</span>
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => update('minPrice', e.target.value)}
                className="input-field pl-7 text-sm"
              />
            </div>
            <div className="text-gray-300 font-light">—</div>
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">₹</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => update('maxPrice', e.target.value)}
                className="input-field pl-7 text-sm"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '< ₹1K', min: '', max: 1000 },
              { label: '₹1K–5K', min: 1000, max: 5000 },
              { label: '₹5K–20K', min: 5000, max: 20000 },
              { label: '₹20K+', min: 20000, max: '' },
            ].map(({ label, min, max }) => (
              <button
                key={label}
                onClick={() => onChange({ ...filters, minPrice: min, maxPrice: max, page: 1 })}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                  String(filters.minPrice) === String(min) && String(filters.maxPrice) === String(max)
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* Min Rating */}
      <FilterSection title="Min Rating">
        <div className="space-y-1">
          {[4, 3, 2, 1].map((r) => (
            <label
              key={r}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition-all duration-150 ${
                Number(filters.rating) === r
                  ? 'bg-amber-50 text-amber-700'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                  Number(filters.rating) === r ? 'border-amber-500 bg-amber-500' : 'border-gray-300'
                }`}
              >
                {Number(filters.rating) === r && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <input
                type="radio"
                name="rating"
                className="sr-only"
                checked={Number(filters.rating) === r}
                onChange={() => update('rating', r)}
              />
              <StarRating rating={r} size="sm" />
              <span className="text-xs text-gray-500 font-medium">& up</span>
            </label>
          ))}
          {filters.rating > 0 && (
            <button
              onClick={() => update('rating', 0)}
              className="text-xs text-gray-400 hover:text-gray-600 px-3 pt-1 transition-colors"
            >
              Clear rating
            </button>
          )}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">
        <label className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
          filters.inStock ? 'bg-emerald-50' : 'hover:bg-gray-50'
        }`}>
          <div
            className={`rounded-full transition-all duration-300 flex items-center px-0.5 flex-shrink-0 ${
              filters.inStock ? 'bg-emerald-500' : 'bg-gray-200'
            }`}
            style={{ height: '22px', width: '40px' }}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                filters.inStock ? 'translate-x-[18px]' : 'translate-x-0'
              }`}
            />
          </div>
          <input
            type="checkbox"
            className="sr-only"
            checked={filters.inStock === true || filters.inStock === 'true'}
            onChange={(e) => update('inStock', e.target.checked)}
          />
          <div>
            <p className={`text-sm font-semibold ${filters.inStock ? 'text-emerald-700' : 'text-gray-700'}`}>
              In Stock Only
            </p>
            <p className="text-xs text-gray-400">Hide sold-out items</p>
          </div>
        </label>
      </FilterSection>
    </aside>
  );
};

export default ProductFilters;
