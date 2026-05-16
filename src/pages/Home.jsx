import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/category.service';
import { productService } from '../services/product.service';
import { DUMMY_CATEGORIES } from '../data/dummyProducts';
import { formatCurrency, PLACEHOLDER_IMG } from '../utils/formatters';
import ProductCard from '../components/product/ProductCard';

// ── SVG Icon library ──────────────────────────────────────────────────────────
const Ic = {
  Bag: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Monitor: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M12 17v4" />
    </svg>
  ),
  Tag: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  Home: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Bolt: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Sparkle: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Rocket: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.84 2.58m-.12-8.54a6 6 0 00-7.38 5.84h4.83m2.55-5.84a14.927 14.927 0 00-2.58 5.84m2.7 2.7c-.104.022-.207.041-.312.061a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  ),
  Package: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Building: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Users: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Star: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  Shield: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Truck: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  Return: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Award: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  Gift: (p) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} {...p}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
};

// ── Static data ───────────────────────────────────────────────────────────────

const CATEGORY_ICONS = {
  '': Ic.Bag,
  'cat-electronics': Ic.Monitor,
  'cat-fashion': Ic.Tag,
  'cat-home': Ic.Home,
  'cat-sports': Ic.Bolt,
  'cat-beauty': Ic.Sparkle,
};

const STATS = [
  { value: '10K+', label: 'Products', Icon: Ic.Package },
  { value: '5K+', label: 'Sellers', Icon: Ic.Building },
  { value: '50K+', label: 'Customers', Icon: Ic.Users },
  { value: '4.9★', label: 'Avg Rating', Icon: Ic.Star },
];

const TRUST_BADGES = [
  { Icon: Ic.Shield, label: 'Secure Payments' },
  { Icon: Ic.Truck, label: 'Fast Delivery' },
  { Icon: Ic.Return, label: 'Easy Returns' },
  { Icon: Ic.Award, label: 'Top Brands' },
];

// Hero slide background images — full-bleed photography like Myntra/Amazon/Apple
const HERO_BG = [
  {
    url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80',
    pos: 'object-center',
    overlay: 'from-black/85 via-black/55 to-black/10',
  },
  {
    url: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1600&q=80',
    pos: 'object-center',
    overlay: 'from-black/85 via-black/55 to-black/10',
  },
  {
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80',
    pos: 'object-center',
    overlay: 'from-black/85 via-black/55 to-black/10',
  },
  {
    url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=80',
    pos: 'object-right',
    overlay: 'from-black/85 via-black/55 to-black/10',
  },
];

const SPOTLIGHT_CATS = [
  {
    name: 'Electronics',
    icon: Ic.Monitor,
    overlay: 'from-blue-900/80 to-indigo-800/70',
    id: 'cat-electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=75',
  },
  {
    name: 'Fashion',
    icon: Ic.Tag,
    overlay: 'from-pink-900/80 to-rose-800/70',
    id: 'cat-fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=75',
  },
  {
    name: 'Home',
    icon: Ic.Home,
    overlay: 'from-amber-900/80 to-orange-800/70',
    id: 'cat-home',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=75',
  },
  {
    name: 'Sports',
    icon: Ic.Bolt,
    overlay: 'from-green-900/80 to-emerald-800/70',
    id: 'cat-sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=75',
  },
  {
    name: 'Beauty',
    icon: Ic.Sparkle,
    overlay: 'from-purple-900/80 to-violet-800/70',
    id: 'cat-beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=75',
  },
  {
    name: 'All',
    icon: Ic.Bag,
    overlay: 'from-slate-900/80 to-gray-800/70',
    id: '',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=400&q=75',
  },
];

const SALE_CHIPS = ['Electronics', 'Fashion', 'Home & Kitchen', 'Sports', 'Beauty'];

const NEW_TAGS = [
  'New Arrivals', 'Trending', 'Just Launched', "Editor's Pick",
  'Bestseller', 'Hot Deal', 'Limited Edition', 'Staff Fav',
];

const SLIDES_COUNT = 4;


const CATEGORY_TILES = [
  {
    name: 'Electronics',
    tagline: 'Gadgets & Tech',
    icon: Ic.Monitor,
    overlay: 'from-blue-900/75 via-blue-800/60 to-indigo-700/50',
    id: 'cat-electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Fashion',
    tagline: 'Clothing & Style',
    icon: Ic.Tag,
    overlay: 'from-rose-900/75 via-pink-800/60 to-rose-700/50',
    id: 'cat-fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Home & Kitchen',
    tagline: 'Decor & Essentials',
    icon: Ic.Home,
    overlay: 'from-amber-900/75 via-orange-800/60 to-amber-700/50',
    id: 'cat-home',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sports & Fitness',
    tagline: 'Gear & Equipment',
    icon: Ic.Bolt,
    overlay: 'from-green-900/75 via-emerald-800/60 to-green-700/50',
    id: 'cat-sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Beauty & Care',
    tagline: 'Skincare & Makeup',
    icon: Ic.Sparkle,
    overlay: 'from-purple-900/75 via-violet-800/60 to-purple-700/50',
    id: 'cat-beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'New Arrivals',
    tagline: 'Just Landed',
    icon: Ic.Rocket,
    overlay: 'from-cyan-900/75 via-teal-800/60 to-cyan-700/50',
    id: '',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
  },
];

// ── Small shared components ──────────────────────────────────────────────────

const WaveDivider = () => (
  <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-20">
    <svg viewBox="0 0 1440 40" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="M0 40h1440V20C1280 4 1120 0 960 0S640 8 480 8 160 0 0 0v40z" />
    </svg>
  </div>
);

const SlideBadge = ({ dot, children }) => (
  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
    <span className={`w-2 h-2 rounded-full animate-pulse-dot ${dot}`} />
    <span className="text-white/90">{children}</span>
  </div>
);

const SlideArrow = ({ className, onClick, label, children }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`absolute z-20 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/25 transition-all duration-200 hover:scale-110 ${className}`}
  >
    {children}
  </button>
);

const SectionHeader = ({ title, subtitle, linkTo, linkLabel = 'View All' }) => (
  <div className="flex items-end justify-between mb-7">
    <div>
      <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-gray-900 tracking-tight">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
    </div>
    {linkTo && (
      <Link
        to={linkTo}
        className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
      >
        {linkLabel}
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    )}
  </div>
);

// Large portrait card for horizontal scroll
const FeaturedCard = ({ product }) => {
  const discount =
    product.comparePrice && product.comparePrice > product.price
      ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
      : 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group flex-shrink-0 w-52 sm:w-60 lg:w-64 block"
    >
      <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-[3/4] shadow-md">
        <img
          src={product.images?.[0]?.url || PLACEHOLDER_IMG}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-[11px] font-bold px-2 py-1 rounded-lg shadow">
            -{discount}%
          </span>
        )}

        <span className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-1 rounded-lg">
          {product.category?.name}
        </span>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-sm line-clamp-2 leading-snug mb-2">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-white font-extrabold text-base">{formatCurrency(product.price)}</span>
            <div className="flex items-center gap-1 bg-white/15 backdrop-blur-sm rounded-full px-2 py-0.5">
              <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-white text-[11px] font-semibold">{product.ratings}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// ── Main component ────────────────────────────────────────────────────────────

const Home = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');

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

  const { data: featuredProducts = [] } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: async () => {
      const res = await productService.getAll({ sort: 'popular', limit: 8 });
      return res.data.data.products;
    },
    staleTime: 5 * 60 * 1000,
  });

  const { data: recommendedProducts = [] } = useQuery({
    queryKey: ['products', 'recommended'],
    queryFn: async () => {
      const res = await productService.getAll({ sort: 'rating', limit: 8 });
      return res.data.data.products;
    },
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent(c => (c + 1) % SLIDES_COUNT), 5000);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (i) => setCurrent(((i % SLIDES_COUNT) + SLIDES_COUNT) % SLIDES_COUNT);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const allCategories = [{ _id: '', name: 'All Products' }, ...(categories || [])];

  return (
    <div>
      {/* ════════════════════════════════════════════════════════
          HERO CAROUSEL
      ════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {/* ── Slide 1: Brand Story ── */}
          <div className="min-w-full flex-shrink-0 relative overflow-hidden min-h-[500px] lg:min-h-[580px]">
            <img
              src={HERO_BG[0].url}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover ${HERO_BG[0].pos}`}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${HERO_BG[0].overlay}`} />
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="text-white animate-fade-in">
                  <SlideBadge dot="bg-emerald-400">India's #1 Premium Marketplace</SlideBadge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight mb-4">
                    Discover
                    <span className="block text-gradient-light">Amazing</span>
                    Products
                  </h1>
                  <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                    Shop from thousands of verified sellers. Unbeatable prices, premium quality,
                    and fast delivery — all in one place.
                  </p>
                  <form onSubmit={handleHeroSearch} className="relative mb-8 max-w-lg">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                          type="text"
                          value={heroSearch}
                          onChange={(e) => setHeroSearch(e.target.value)}
                          placeholder="Search products, brands..."
                          className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all text-sm font-medium"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-3.5 bg-white text-primary-700 font-bold rounded-xl hover:bg-white/90 transition-all text-sm flex-shrink-0"
                      >
                        Search
                      </button>
                    </div>
                  </form>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {TRUST_BADGES.map(({ Icon, label }) => (
                      <div key={label} className="flex items-center gap-1.5 text-white/60 text-sm">
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="hidden lg:grid grid-cols-2 gap-4 animate-slide-up">
                  {STATS.map(({ value, label, Icon }) => (
                    <div key={label} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-all duration-200 hover:-translate-y-0.5">
                      <Icon className="w-8 h-8 text-white/60 mb-3" />
                      <div className="text-3xl font-extrabold font-display text-white mb-0.5">{value}</div>
                      <div className="text-white/60 text-sm font-medium">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <WaveDivider />
          </div>

          {/* ── Slide 2: Mega Sale ── */}
          <div className="min-w-full flex-shrink-0 relative overflow-hidden min-h-[500px] lg:min-h-[580px]">
            <img
              src={HERO_BG[1].url}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover ${HERO_BG[1].pos}`}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${HERO_BG[1].overlay}`} />
            <div className="absolute inset-0 bg-gradient-to-br from-red-900/40 via-transparent to-transparent" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="text-white">
                  <SlideBadge dot="bg-yellow-400">Limited Time Offer</SlideBadge>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight mb-4">
                    Mega Sale
                    <span className="block text-yellow-300">Up to 70% Off</span>
                  </h2>
                  <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-lg">
                    Biggest discounts across Electronics, Fashion, Home &amp; more. Grab your favorites before they're gone!
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {SALE_CHIPS.map((chip) => (
                      <span key={chip} className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm font-medium text-white/80">
                        {chip}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/search"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-yellow-400 text-gray-900 font-bold rounded-xl hover:bg-yellow-300 transition-all text-sm shadow-lg"
                  >
                    Shop Sale Now
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                <div className="hidden lg:flex justify-center items-center">
                  <div className="relative">
                    <div className="w-72 h-72 rounded-full bg-white/5 border-2 border-white/20 flex flex-col items-center justify-center backdrop-blur-sm shadow-2xl">
                      <div className="text-white/50 text-sm font-semibold tracking-widest uppercase mb-1">Save Up To</div>
                      <div className="text-white font-black leading-none" style={{ fontSize: '7rem' }}>70</div>
                      <div className="text-yellow-300 text-3xl font-extrabold -mt-2">% OFF</div>
                    </div>
                    <div className="absolute -top-3 -right-4 bg-yellow-400 text-gray-900 rounded-xl px-3 py-1.5 text-xs font-black shadow-lg rotate-12">
                      HOT DEAL
                    </div>
                    <div className="absolute -bottom-3 -left-4 bg-white text-red-600 rounded-xl px-3 py-1.5 text-xs font-black shadow-lg -rotate-6">
                      ENDS SOON
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <WaveDivider />
          </div>

          {/* ── Slide 3: Category Spotlight ── */}
          <div className="min-w-full flex-shrink-0 relative overflow-hidden min-h-[500px] lg:min-h-[580px]">
            <img
              src={HERO_BG[2].url}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover ${HERO_BG[2].pos}`}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${HERO_BG[2].overlay}`} />
            <div className="absolute inset-0 bg-gradient-to-br from-teal-900/35 via-transparent to-transparent" />
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-300/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="text-white">
                  <SlideBadge dot="bg-teal-400">Browse by Category</SlideBadge>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight mb-4">
                    Explore
                    <span className="block text-emerald-300">Our Collections</span>
                  </h2>
                  <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                    From cutting-edge electronics to timeless fashion — find everything you love
                    across our hand-picked categories.
                  </p>
                  <Link
                    to="/search"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-teal-800 font-bold rounded-xl hover:bg-teal-50 transition-all text-sm shadow-lg"
                  >
                    Explore All Products
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                <div className="hidden lg:grid grid-cols-3 gap-3">
                  {SPOTLIGHT_CATS.map(({ name, icon: CatIcon, overlay, id, image }) => (
                    <button
                      key={name}
                      onClick={() => navigate(id ? `/search?category=${id}` : '/search')}
                      className="group relative rounded-2xl overflow-hidden text-white text-center hover:scale-105 transition-transform duration-200 shadow-lg cursor-pointer aspect-square"
                    >
                      <img
                        src={image}
                        alt={name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${overlay}`} />
                      <div className="relative z-10 flex flex-col items-center justify-center h-full p-3">
                        <CatIcon className="w-7 h-7 mb-1.5 text-white/90" />
                        <div className="text-sm font-bold">{name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <WaveDivider />
          </div>

          {/* ── Slide 4: New Arrivals ── */}
          <div className="min-w-full flex-shrink-0 relative overflow-hidden min-h-[500px] lg:min-h-[580px]">
            <img
              src={HERO_BG[3].url}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover ${HERO_BG[3].pos}`}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${HERO_BG[3].overlay}`} />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-transparent to-transparent" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="text-white">
                  <SlideBadge dot="bg-fuchsia-400">Just Arrived</SlideBadge>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight mb-4">
                    New Season
                    <span className="block text-fuchsia-300">New Style</span>
                  </h2>
                  <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                    Freshly curated arrivals across all categories. Be the first to discover
                    what's trending this season.
                  </p>
                  <div className="flex items-center gap-6 mb-8">
                    <div>
                      <div className="text-3xl font-extrabold font-display text-white">500+</div>
                      <div className="text-white/60 text-sm">New this week</div>
                    </div>
                    <div className="w-px h-10 bg-white/20" />
                    <div>
                      <div className="text-3xl font-extrabold font-display text-white">Daily</div>
                      <div className="text-white/60 text-sm">Fresh updates</div>
                    </div>
                    <div className="w-px h-10 bg-white/20" />
                    <div>
                      <div className="text-3xl font-extrabold font-display text-white">Free</div>
                      <div className="text-white/60 text-sm">First delivery</div>
                    </div>
                  </div>
                  <Link
                    to="/search?sort=newest"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-purple-700 font-bold rounded-xl hover:bg-purple-50 transition-all text-sm shadow-lg"
                  >
                    Discover New Arrivals
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                <div className="hidden lg:flex flex-wrap gap-3 content-center">
                  {NEW_TAGS.map((tag, i) => (
                    <span
                      key={tag}
                      className={`px-4 py-2 rounded-full text-sm font-semibold border border-white/20 backdrop-blur-sm ${
                        i % 3 === 0
                          ? 'bg-white/15 text-white'
                          : i % 3 === 1
                          ? 'bg-fuchsia-500/30 text-fuchsia-100'
                          : 'bg-purple-500/30 text-purple-100'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <WaveDivider />
          </div>
        </div>

        {/* ── Arrow Controls ── */}
        <SlideArrow className="left-3 sm:left-5" onClick={() => goTo(current - 1)} label="Previous slide">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </SlideArrow>
        <SlideArrow className="right-3 sm:right-5" onClick={() => goTo(current + 1)} label="Next slide">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </SlideArrow>

        {/* ── Dot Indicators ── */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {Array.from({ length: SLIDES_COUNT }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CATEGORY BAR
      ════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3">
            {allCategories.map((cat) => {
              const CatIcon = CATEGORY_ICONS[cat._id] || Ic.Tag;
              return (
                <button
                  key={cat._id}
                  onClick={() => navigate(cat._id ? `/search?category=${cat._id}` : '/search')}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
                >
                  <CatIcon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          FEATURED PRODUCTS — horizontal scroll
      ════════════════════════════════════════════════════════ */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Products"
            subtitle="Hand-picked by our curation team"
            linkTo="/search"
          />
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {featuredProducts.map((product) => (
            <FeaturedCard key={product._id} product={product} />
          ))}
          <Link
            to="/search"
            className="flex-shrink-0 w-52 sm:w-60 lg:w-64 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-3 text-gray-400 hover:border-primary-400 hover:text-primary-600 transition-all duration-200 aspect-[3/4]"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-center px-4">Browse All Products</span>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          OFFER BANNER — between sections
      ════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Ic.Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-extrabold text-lg leading-tight">First Order? Get ₹150 Off!</p>
                <p className="text-white/80 text-sm">Free delivery on orders above ₹999</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 text-center">
                <span className="text-white text-xs font-semibold block leading-none mb-0.5">USE CODE</span>
                <span className="text-white font-black text-lg tracking-widest">WELCOME150</span>
              </div>
              <Link
                to="/search"
                className="flex-shrink-0 px-5 py-2.5 bg-white text-orange-600 font-bold rounded-xl text-sm hover:bg-orange-50 transition-all shadow-md"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          RECOMMENDED FOR YOU — responsive grid
      ════════════════════════════════════════════════════════ */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Recommended for You"
            subtitle="Top-rated picks across all categories"
            linkTo="/search?sort=rating"
            linkLabel="See All"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {recommendedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CONTINUE YOUR SHOPPING — category grid with image backgrounds
      ════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Continue Your Shopping"
            subtitle="Explore our top categories"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CATEGORY_TILES.map(({ name, tagline, icon: TileIcon, overlay, id, image }) => (
              <button
                key={name}
                onClick={() => navigate(id ? `/search?category=${id}` : '/search?sort=newest')}
                className="group relative rounded-2xl overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl min-h-[180px] sm:min-h-[200px]"
              >
                <img
                  src={image}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${overlay} transition-opacity duration-300 group-hover:opacity-90`} />
                <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                  <TileIcon className="w-10 h-10 mb-2 text-white/85 drop-shadow" />
                  <h3 className="text-white font-extrabold font-display text-lg leading-tight drop-shadow">{name}</h3>
                  <p className="text-white/65 text-sm mt-0.5 mb-3">{tagline}</p>
                  <span className="inline-flex items-center gap-1 text-white/80 text-xs font-semibold group-hover:gap-2 transition-all">
                    Shop now
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SELLER CTA BANNER
      ════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-primary-700 via-violet-700 to-purple-700 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white mb-3">
            Want to sell on MarketPlace?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Join 5,000+ sellers and reach millions of customers across India. Easy setup, zero listing fees.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-700 font-bold rounded-xl text-base hover:bg-white/90 hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Start Selling Today
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
