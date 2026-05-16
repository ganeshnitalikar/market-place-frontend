import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/product.service';
import { categoryService } from '../services/category.service';
import ProductCard from '../components/product/ProductCard';
import Pagination from '../components/common/Pagination';
import StarRating from '../components/common/StarRating';
import { DUMMY_PRODUCTS, DUMMY_CATEGORIES, getFilteredDummyProducts } from '../data/dummyProducts';
import { useApiSeeded } from '../hooks/useApiSeeded';

// ── Icons ──────────────────────────────────────────────────────────────────────
const XIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const FilterIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
  </svg>
);
const ChevronDownIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);
const SortAscIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
  </svg>
);
const EmptySearchIcon = ({ className = 'w-16 h-16' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const TagIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3H5a2 2 0 00-2 2v2c0 .53.21 1.04.59 1.42l8 8a2 2 0 002.83 0l4-4a2 2 0 000-2.83l-8-8A2 2 0 007 3z" />
  </svg>
);
const CurrencyIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const StarFilterIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);
const CheckIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// ── Category SVG Icons ─────────────────────────────────────────────────────────
const CATEGORY_SVG = {
  'cat-electronics': (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'cat-fashion': (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  'cat-home': (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  'cat-sports': (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  'cat-beauty': (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
};

// ── Sort Options ───────────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
];

// ── Price Presets ──────────────────────────────────────────────────────────────
const PRICE_PRESETS = [
  { label: 'Under ₹1K', min: '', max: '1000' },
  { label: '₹1K – 5K', min: '1000', max: '5000' },
  { label: '₹5K – 20K', min: '5000', max: '20000' },
  { label: 'Above ₹20K', min: '20000', max: '' },
];

// ── Filter Accordion Section ───────────────────────────────────────────────────
const FilterSection = ({ title, icon, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 border-b border-gray-100 last:border-0 last:pb-0 first:pt-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full group"
      >
        <div className="flex items-center gap-2">
          <span className="text-primary-500">{icon}</span>
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-800 transition-colors">
            {title}
          </span>
        </div>
        <span className={`text-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <ChevronDownIcon className="w-3.5 h-3.5" />
        </span>
      </button>
      {open && <div className="mt-3 animate-fade-in">{children}</div>}
    </div>
  );
};

// ── Product Loading Skeleton ───────────────────────────────────────────────────
const ProductSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
    <div className="aspect-square bg-gray-100 shimmer-bg" />
    <div className="p-4 space-y-2.5">
      <div className="h-3 bg-gray-100 rounded-lg shimmer-bg w-16" />
      <div className="h-4 bg-gray-100 rounded-lg shimmer-bg w-full" />
      <div className="h-4 bg-gray-100 rounded-lg shimmer-bg w-2/3" />
      <div className="h-3 bg-gray-100 rounded-lg shimmer-bg w-24 mt-1" />
      <div className="h-9 bg-gray-100 rounded-xl shimmer-bg mt-3" />
    </div>
  </div>
);

// ── Main Component ─────────────────────────────────────────────────────────────
const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isApiSeeded = useApiSeeded();

  // All filter state derives from URL
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = Number(searchParams.get('rating') || 0);
  const inStock = searchParams.get('inStock') === 'true';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page') || 1);


  // ── URL param helpers ────────────────────────────────────────────
  const setParam = (key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.delete('page');
      const isEmpty = value === undefined || value === '' || value === false || Number(value) === 0;
      if (isEmpty) next.delete(key);
      else next.set(key, String(value));
      return next;
    }, { replace: true });
  };

  const setMultiParams = (updates) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.delete('page');
      Object.entries(updates).forEach(([k, v]) => {
        const isEmpty = v === undefined || v === '' || v === false || Number(v) === 0;
        if (isEmpty) next.delete(k);
        else next.set(k, String(v));
      });
      return next;
    }, { replace: true });
  };

  // Clears only sidebar filters, keeps the search query
  const clearAllFilters = () => {
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    setSearchParams(next, { replace: true });
  };

  // Clears just the search query, keeps all sidebar filters
  const clearSearch = () => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.delete('q');
      next.delete('page');
      return next;
    }, { replace: true });
  };

  const setPageNum = (p) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (p > 1) next.set('page', String(p));
      else next.delete('page');
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Queries ──────────────────────────────────────────────────────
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

  const dummyResult = () =>
    getFilteredDummyProducts(DUMMY_PRODUCTS, {
      search: q, category, minPrice, maxPrice, rating, inStock, sort, page, limit: 12,
    });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['products-search', { q, category, minPrice, maxPrice, rating, inStock, sort, page, isApiSeeded }],
    queryFn: async () => {
      if (!isApiSeeded) return dummyResult();
      try {
        const res = await productService.getAll({
          search: q, category, minPrice, maxPrice, rating, inStock, sort, page, limit: 12,
        });
        return res.data.data;
      } catch {
        return dummyResult();
      }
    },
    placeholderData: () => dummyResult(),
    retry: false,
  });

  const products = data?.products || [];
  const pagination = data?.pagination;

  // ── Active filter chips ──────────────────────────────────────────
  const activeFilterCount = [
    category, minPrice, maxPrice,
    rating > 0 ? rating : null,
    inStock || null,
  ].filter(Boolean).length;

  const activeChips = [];
  if (category) {
    const cat = categories?.find(c => c._id === category);
    if (cat) activeChips.push({ key: 'category', label: cat.name });
  }
  if (minPrice && maxPrice) activeChips.push({ key: 'price', label: `₹${Number(minPrice).toLocaleString('en-IN')} – ₹${Number(maxPrice).toLocaleString('en-IN')}` });
  else if (minPrice) activeChips.push({ key: 'price', label: `From ₹${Number(minPrice).toLocaleString('en-IN')}` });
  else if (maxPrice) activeChips.push({ key: 'price', label: `Up to ₹${Number(maxPrice).toLocaleString('en-IN')}` });
  if (rating > 0) activeChips.push({ key: 'rating', label: `${rating}★ & above` });
  if (inStock) activeChips.push({ key: 'inStock', label: 'In Stock Only' });

  const removeChip = (key) => {
    if (key === 'category') setParam('category', '');
    else if (key === 'price') setMultiParams({ minPrice: '', maxPrice: '' });
    else if (key === 'rating') setParam('rating', 0);
    else if (key === 'inStock') setParam('inStock', false);
  };

  // ── Filter sidebar panel (shared between desktop & mobile drawer) ──
  const FilterPanel = () => (
    <aside className="space-y-0">
      <div className="flex items-center justify-between pb-4 mb-1">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center">
            <FilterIcon className="w-3.5 h-3.5 text-primary-600" />
          </div>
          <span className="font-bold text-gray-900 text-base">Filters</span>
          {activeFilterCount > 0 && (
            <span className="text-[11px] font-bold bg-primary-600 text-white px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5"
          >
            <XIcon className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <FilterSection
        title="Category"
        icon={<TagIcon />}
      >
        <div className="space-y-0.5">
          {[{ _id: '', name: 'All Categories' }, ...(categories || [])].map(cat => {
            const isActive = category === cat._id;
            return (
              <button
                key={cat._id}
                onClick={() => setParam('category', cat._id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 text-left ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
                  isActive ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                }`}>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                {cat._id && CATEGORY_SVG[cat._id] && (
                  <span className={`flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-gray-400'}`}>
                    {CATEGORY_SVG[cat._id]}
                  </span>
                )}
                <span className="flex-1 truncate">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" icon={<CurrencyIcon />}>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            {PRICE_PRESETS.map(({ label, min, max }) => {
              const isActive = String(minPrice) === String(min) && String(maxPrice) === String(max);
              return (
                <button
                  key={label}
                  onClick={() => setMultiParams({ minPrice: min, maxPrice: max })}
                  className={`text-xs px-2 py-2 rounded-xl border font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-primary-400 hover:text-primary-700 hover:bg-primary-50'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2 items-center">
            <div className="relative flex-1">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-semibold pointer-events-none">₹</span>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={e => setParam('minPrice', e.target.value)}
                className="input-field pl-6 text-xs py-2"
              />
            </div>
            <span className="text-gray-300 font-light">—</span>
            <div className="relative flex-1">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-semibold pointer-events-none">₹</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={e => setParam('maxPrice', e.target.value)}
                className="input-field pl-6 text-xs py-2"
              />
            </div>
          </div>
        </div>
      </FilterSection>

      {/* Min Rating */}
      <FilterSection title="Min Rating" icon={<StarFilterIcon className="w-3.5 h-3.5 text-amber-500" />}>
        <div className="space-y-0.5">
          {[4, 3, 2, 1].map(r => (
            <button
              key={r}
              onClick={() => setParam('rating', rating === r ? 0 : r)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ${
                Number(rating) === r ? 'bg-amber-50 text-amber-700' : 'hover:bg-gray-50'
              }`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
                Number(rating) === r ? 'border-amber-500 bg-amber-500' : 'border-gray-300'
              }`}>
                {Number(rating) === r && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>
              <StarRating rating={r} size="sm" />
              <span className="text-xs text-gray-500 font-medium">& above</span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability" icon={<CheckIcon />} defaultOpen={true}>
        <button
          onClick={() => setParam('inStock', !inStock)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 ${
            inStock ? 'bg-emerald-50' : 'hover:bg-gray-50'
          }`}
        >
          <div
            className={`relative rounded-full transition-all duration-300 flex-shrink-0 ${
              inStock ? 'bg-emerald-500' : 'bg-gray-200'
            }`}
            style={{ height: '20px', width: '36px' }}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                inStock ? 'translate-x-[17px]' : 'translate-x-[2px]'
              }`}
            />
          </div>
          <div className="text-left">
            <p className={`text-sm font-semibold ${inStock ? 'text-emerald-700' : 'text-gray-700'}`}>
              In Stock Only
            </p>
            <p className="text-xs text-gray-400">Hide sold-out items</p>
          </div>
        </button>
      </FilterSection>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
            <Link to="/" className="hover:text-primary-600 transition-colors font-medium">Home</Link>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span className="font-semibold text-gray-600">Search</span>
            {q && (
              <>
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                <span className="font-semibold text-gray-900 truncate max-w-[240px]">&ldquo;{q}&rdquo;</span>
              </>
            )}
          </nav>

          {/* Result summary */}
          {!isLoading && (
            <p className="text-sm text-gray-500 mt-3 flex items-center gap-1.5 flex-wrap">
              {q ? (
                <>
                  <span className="font-bold text-gray-900 text-base">
                    {(pagination?.total ?? products.length).toLocaleString('en-IN')}
                  </span>
                  <span>results for</span>
                  <span className="font-semibold text-primary-600">&ldquo;{q}&rdquo;</span>
                </>
              ) : (
                <>
                  <span>Showing</span>
                  <span className="font-bold text-gray-900 text-base">
                    {(pagination?.total ?? products.length).toLocaleString('en-IN')}
                  </span>
                  <span>products</span>
                </>
              )}
              {category && categories && (
                <span className="text-gray-400">
                  {' '}in{' '}
                  <span className="font-semibold text-gray-700">
                    {categories.find(c => c._id === category)?.name}
                  </span>
                </span>
              )}
              {isFetching && !isLoading && (
                <span className="inline-flex items-center gap-1 text-primary-500 text-xs">
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Updating...
                </span>
              )}
            </p>
          )}
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6 items-start">

          {/* ── Desktop Sidebar ── */}
          <div className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
            <div className="card p-5 sticky top-[88px]">
              <FilterPanel />
            </div>
          </div>

          {/* ── Results Area ── */}
          <div className="flex-1 min-w-0">

            {/* Toolbar: filter btn (mobile) + chips + sort */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm flex-shrink-0"
              >
                <FilterIcon className="w-4 h-4 text-primary-600" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Active chips area: search query chip + filter chips */}
              {(q || activeChips.length > 0) && (
                <div className="flex items-center gap-2 flex-1 min-w-0 overflow-x-auto no-scrollbar">
                  {/* Search query chip */}
                  {q && (
                    <button
                      onClick={clearSearch}
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white rounded-full text-xs font-semibold hover:bg-rose-600 transition-all duration-150 group"
                    >
                      <svg className="w-3 h-3 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      &ldquo;{q}&rdquo;
                      <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                    </button>
                  )}
                  {/* Filter chips */}
                  {activeChips.map(chip => (
                    <button
                      key={chip.key}
                      onClick={() => removeChip(chip.key)}
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 border border-primary-200 rounded-full text-xs font-semibold hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-all duration-150 group"
                    >
                      {chip.label}
                      <XIcon className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                    </button>
                  ))}
                  {/* Clear all (search + filters) */}
                  {(q || activeChips.length > 0) && (q ? activeChips.length > 0 : activeChips.length > 1) && (
                    <button
                      onClick={() => setSearchParams({}, { replace: true })}
                      className="flex-shrink-0 text-xs font-semibold text-gray-400 hover:text-rose-600 transition-colors whitespace-nowrap px-1"
                    >
                      Clear all
                    </button>
                  )}
                </div>
              )}

              {/* Sort dropdown */}
              <div className="ml-auto flex-shrink-0">
                <div className="relative">
                  <SortAscIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                  <select
                    value={sort}
                    onChange={e => setParam('sort', e.target.value)}
                    className="pl-8 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all hover:border-gray-300 cursor-pointer shadow-sm"
                  >
                    {SORT_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDownIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Product Grid / Skeletons / Empty */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 card">
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gray-100 flex items-center justify-center">
                  <EmptySearchIcon className="w-9 h-9 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto mb-6 leading-relaxed">
                  {q
                    ? `We couldn't find anything for "${q}". Try different keywords or explore categories.`
                    : 'No products match the selected filters. Try adjusting your criteria.'}
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  {activeFilterCount > 0 && (
                    <button onClick={clearAllFilters} className="btn-primary">
                      Clear Filters
                    </button>
                  )}
                  <Link to="/" className="btn-secondary">
                    Browse All Products
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
                  {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                {pagination && pagination.pages > 1 && (
                  <div className="mt-8">
                    <Pagination
                      currentPage={pagination.page || 1}
                      totalPages={pagination.pages || 1}
                      onPageChange={setPageNum}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile Filter Drawer ── */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 w-80 max-w-[90vw] bg-white z-50 shadow-2xl flex flex-col lg:hidden animate-slide-down"
            style={{ transform: 'none', animation: 'slideInLeft 0.3s ease-out' }}>
            <div
              className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <FilterIcon className="w-4 h-4 text-primary-600" />
                <h2 className="font-bold text-gray-900 text-lg">Filters</h2>
                {activeFilterCount > 0 && (
                  <span className="text-[11px] font-bold bg-primary-600 text-white px-2 py-0.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Close filters"
              >
                <XIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel />
            </div>
            <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
              <button
                onClick={() => setDrawerOpen(false)}
                className="btn-primary w-full py-3 text-base"
              >
                View {(pagination?.total ?? products.length).toLocaleString('en-IN')} Results
              </button>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default SearchPage;
