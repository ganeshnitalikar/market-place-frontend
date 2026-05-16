import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authService } from '../../services/auth.service';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import useAuth from '../../hooks/useAuth';

// ── Icons ──────────────────────────────────────────────────────────────────────
const CartIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);
const HeartIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);
const LogoIcon = () => (
  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
    <path d="M16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);
const SearchIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const XIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);
const LogoutIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);
const GiftIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
);

// ── Small reusables ────────────────────────────────────────────────────────────
const NavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-150"
  >
    {children}
  </Link>
);

const DropdownLink = ({ to, icon, children }) => (
  <Link
    to={to}
    className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
  >
    {icon && <span className="text-gray-400 flex-shrink-0">{icon}</span>}
    {children}
  </Link>
);

// ── Navbar ─────────────────────────────────────────────────────────────────────
const Navbar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, isBuyer, isSeller, isAdmin } = useAuth();
  const logout = useAuthStore(s => s.logout);
  const clearCart = useCartStore(s => s.clearCart);
  const itemCount = useCartStore(s => s.itemCount);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  // Search state — pre-fill from URL when already on /search
  const [navSearch, setNavSearch] = useState('');
  const mobileSearchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus mobile search input when it opens
  useEffect(() => {
    if (mobileSearchOpen) {
      setTimeout(() => mobileSearchInputRef.current?.focus(), 50);
    }
  }, [mobileSearchOpen]);

  const { mutate: logoutMutate } = useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      logout();
      clearCart();
      queryClient.clear();
      navigate('/');
    },
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const q = navSearch.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
    setNavSearch('');
    setMobileSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      {/* ── Announcement Banner ── */}
      {bannerVisible && (
        <div className="relative bg-gradient-to-r from-primary-700 via-violet-600 to-primary-600 text-white text-xs py-2 px-4">
          <div className="flex items-center justify-center gap-2 font-medium tracking-wide">
            <GiftIcon />
            <span>
              Free shipping on orders above ₹999&nbsp;&nbsp;·&nbsp;&nbsp;Use code{' '}
              <span className="font-bold bg-white/20 px-1.5 py-0.5 rounded-md tracking-wider">SAVE10</span>
              {' '}for extra 10% off
            </span>
          </div>
          <button
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/60 hover:text-white rounded-md hover:bg-white/10 transition-colors"
          >
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── Main Nav ── */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-100/80'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 h-16">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-violet-600 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-200">
                <LogoIcon />
              </div>
              <span className="text-lg font-extrabold text-gradient hidden sm:inline">MarketPlace</span>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden lg:flex items-center gap-0.5 flex-shrink-0">
              <NavLink to="/">Home</NavLink>
              {isAdmin && <NavLink to="/admin/dashboard">Admin Panel</NavLink>}
              {isSeller && <NavLink to="/seller/dashboard">Seller Hub</NavLink>}
            </div>

            {/* ── Center Search Bar (desktop) ── */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 mx-4 lg:mx-6 max-w-lg xl:max-w-2xl"
            >
              <div className="relative w-full group">
                <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary-500 transition-colors pointer-events-none" />
                <input
                  type="text"
                  value={navSearch}
                  onChange={e => setNavSearch(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  className="w-full pl-10 pr-20 py-2.5 border-2 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:border-primary-500 text-sm font-medium placeholder-gray-400 transition-all duration-200 hover:border-gray-300 hover:bg-white"
                />
                {navSearch && (
                  <button
                    type="button"
                    onClick={() => setNavSearch('')}
                    className="absolute right-[52px] top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-all"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all text-xs font-bold flex items-center gap-1.5"
                >
                  <SearchIcon className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Search</span>
                </button>
              </div>
            </form>

            {/* ── Right Actions ── */}
            <div className="flex items-center gap-1 ml-auto flex-shrink-0">
              {/* Mobile search toggle */}
              <button
                onClick={() => setMobileSearchOpen(v => !v)}
                className="md:hidden p-2.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                aria-label="Search"
              >
                <SearchIcon className="w-5 h-5" />
              </button>

              {isBuyer && (
                <>
                  <Link
                    to="/wishlist"
                    className="p-2.5 text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-150"
                    aria-label="Wishlist"
                  >
                    <HeartIcon />
                  </Link>
                  <Link
                    to="/cart"
                    className="relative p-2.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-150"
                    aria-label="Cart"
                  >
                    <CartIcon />
                    {itemCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-primary-600 text-white text-[10px] rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-bold px-1 animate-bounce-in shadow-sm">
                        {itemCount > 9 ? '9+' : itemCount}
                      </span>
                    )}
                  </Link>
                </>
              )}

              {isAuthenticated ? (
                <div className="relative group ml-0.5">
                  <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-50 transition-all duration-150">
                    <div className="w-7 h-7 bg-gradient-to-br from-primary-400 to-violet-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden md:inline text-sm font-semibold text-gray-700">
                      {user?.name?.split(' ')[0]}
                    </span>
                    <span className="hidden md:block"><ChevronDownIcon /></span>
                  </button>

                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100/80 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 animate-slide-down">
                    <div className="px-4 py-2.5 border-b border-gray-50 mb-1">
                      <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
                    </div>
                    {isBuyer && (
                      <>
                        <DropdownLink to="/profile">My Profile</DropdownLink>
                        <DropdownLink to="/orders">My Orders</DropdownLink>
                        <DropdownLink to="/profile/addresses">Addresses</DropdownLink>
                        <DropdownLink to="/wishlist">Wishlist</DropdownLink>
                      </>
                    )}
                    {isSeller && (
                      <>
                        <DropdownLink to="/seller/dashboard">Dashboard</DropdownLink>
                        <DropdownLink to="/seller/products">My Products</DropdownLink>
                        <DropdownLink to="/seller/orders">Orders</DropdownLink>
                      </>
                    )}
                    {isAdmin && (
                      <>
                        <DropdownLink to="/admin/dashboard">Dashboard</DropdownLink>
                        <DropdownLink to="/admin/users">Users</DropdownLink>
                        <DropdownLink to="/admin/products">Products</DropdownLink>
                        <DropdownLink to="/admin/orders">Orders</DropdownLink>
                        <DropdownLink to="/admin/categories">Categories</DropdownLink>
                      </>
                    )}
                    <hr className="my-1.5 border-gray-100" />
                    <button
                      onClick={() => logoutMutate()}
                      className="flex w-full items-center gap-2.5 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogoutIcon />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-1">
                  <Link
                    to="/login"
                    className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-xl transition-all duration-150"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-sm font-semibold bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all hover:shadow-md hover:-translate-y-px"
                  >
                    Get Started
                  </Link>
                </div>
              )}

              {/* Hamburger (mobile) */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden ml-1 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
                aria-label="Menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Expandable Search Bar ── */}
        {mobileSearchOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-sm px-4 py-3 animate-slide-down">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  value={navSearch}
                  onChange={e => setNavSearch(e.target.value)}
                  placeholder="Search products, brands..."
                  className="w-full pl-10 pr-20 py-3 border-2 border-gray-200 rounded-xl bg-white focus:outline-none focus:border-primary-500 text-sm font-medium placeholder-gray-400 transition-all"
                />
                {navSearch && (
                  <button
                    type="button"
                    onClick={() => setNavSearch('')}
                    className="absolute right-[68px] top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary-600 text-white rounded-lg text-sm font-bold hover:bg-primary-700 transition-all"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-sm animate-slide-down">
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-0.5">
              <NavLink to="/" onClick={() => setMobileOpen(false)}>Home</NavLink>
              <NavLink to="/search" onClick={() => setMobileOpen(false)}>Browse Products</NavLink>
              {isAdmin && <NavLink to="/admin/dashboard" onClick={() => setMobileOpen(false)}>Admin Panel</NavLink>}
              {isSeller && <NavLink to="/seller/dashboard" onClick={() => setMobileOpen(false)}>Seller Hub</NavLink>}
              {isBuyer && (
                <>
                  <NavLink to="/orders" onClick={() => setMobileOpen(false)}>My Orders</NavLink>
                  <NavLink to="/wishlist" onClick={() => setMobileOpen(false)}>Wishlist</NavLink>
                </>
              )}
              {!isAuthenticated && (
                <div className="pt-3 flex gap-2 border-t border-gray-100 mt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-xl transition-colors hover:bg-gray-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2.5 text-sm font-semibold bg-primary-600 text-white rounded-xl transition-colors hover:bg-primary-700"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
