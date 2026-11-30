import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Navigation,
  Lock,
  LogOut,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Sun,
  Moon
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTS, FALLBACK_IMAGE } from '../data/products';

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults =
    searchQuery.trim().length > 1
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.materials.some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()))
        ).slice(0, 5)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { label: 'COLLECTIONS', href: '/shop' },
    { label: 'LIMITED EDITIONS', href: '/shop?filter=limited', hasDot: true },
    { label: 'THE VAULT', href: '/shop' },
    { label: 'LIVE GPS TRACK', href: '/track', isTrack: true },
    { label: 'CHECKOUT', href: '/checkout' }
  ];

  const firstName = user?.fullName ? user.fullName.split(' ')[0] : 'Member';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0C0E]/95 backdrop-blur-md text-white border-b border-[#C6A45E]/20 select-none shadow-2xl transition-all">
      
      {/* 1. TOP EXCLUSIVITY TELEMETRY STRIP */}
      <div className="w-full bg-[#08090B]/90 py-1.5 px-4 border-b border-white/5 font-mono text-[10px] tracking-wider text-stone-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A45E] animate-pulse" />
            <span className="text-white uppercase font-bold tracking-widest text-[10px]">
              STRICTLY SOLD ONLY ON AURELIAPRIVE.COM • NEVER AVAILABLE ON ANY OTHER APP
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-stone-400">
            <span className="text-[#C6A45E] flex items-center gap-1 font-bold">
              <Lock className="w-3 h-3" />
              DIRECT-TO-COLLECTOR ATELIER
            </span>
            <span>•</span>
            <span>ARMORED MAYBACH COURIER PROTOCOL</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN OBSIDIAN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-6">
          
          {/* LEFT: BOLD GEOMETRIC WORDMARK + TINY GOLD PILL "PRIVATE ATELIER" */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-[#14161A] border border-[#C6A45E]/50 flex items-center justify-center text-[#C6A45E] font-condensed font-bold text-xl group-hover:border-[#C6A45E] transition-colors shadow-lg group-hover:scale-105">
              MA
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-condensed font-bold text-2xl tracking-[0.18em] text-white uppercase leading-none">
                  MAISON AURELIA
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#C6A45E]/15 text-[#C6A45E] border border-[#C6A45E]/30 text-[9px] font-mono font-bold tracking-wider uppercase">
                  PRIVATE ATELIER
                </span>
              </div>
              <span className="text-[8px] font-mono tracking-[0.25em] text-stone-400 uppercase mt-1">
                GENEVA • NEUCHÂTEL • FLORENCE • JAIPUR
              </span>
            </div>
          </Link>

          {/* CENTER: TRACKED UPPERCASE NAVIGATION LINKS WITH ACTIVE INDICATOR */}
          <nav className="hidden lg:flex items-center gap-7 font-condensed font-bold text-sm tracking-[0.18em] text-stone-300">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/shop'
                  ? location.pathname === '/shop' && !location.search.includes('filter=limited')
                  : link.href.includes('filter=limited')
                  ? location.search.includes('filter=limited')
                  : location.pathname === link.href;

              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative py-1 hover:text-[#C6A45E] transition-colors uppercase flex items-center gap-1.5 ${
                    isActive ? 'text-[#C6A45E]' : ''
                  }`}
                >
                  {link.isTrack && (
                    <Navigation className="w-3.5 h-3.5 text-[#C6A45E] animate-pulse" />
                  )}
                  <span>{link.label}</span>
                  {link.hasDot && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6A45E]" />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#C6A45E]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: SEARCH, WISHLIST, BAG, MEMBER STATUS */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            
            {/* Search Trigger */}
            <div ref={searchRef} className="relative">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2.5 rounded-full text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
                title="Search Atelier Creations"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Floating Quick Search Modal */}
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-3 w-80 sm:w-96 bg-[#14161A] border border-[#C6A45E]/30 rounded-2xl shadow-2xl p-3 z-50 backdrop-blur-xl"
                  >
                    <form onSubmit={handleSearchSubmit} className="relative">
                      <input
                        type="text"
                        autoFocus
                        placeholder="Search tourbillon, carbotech, oud..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                      />
                      <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    </form>

                    {searchResults.length > 0 && (
                      <div className="mt-3 divide-y divide-white/5 max-h-64 overflow-y-auto">
                        {searchResults.map((p) => (
                          <Link
                            key={p.id}
                            to={`/product/${p.id}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="flex items-center gap-3 py-2 px-1 hover:bg-white/5 rounded-lg transition-colors"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                              }}
                              className="w-10 h-10 object-contain rounded bg-white/5"
                            />
                            <div className="flex-1 min-w-0 text-left">
                              <span className="text-[10px] text-[#C6A45E] font-mono block">
                                {p.editionLabel}
                              </span>
                              <span className="text-xs text-white font-bold truncate block">
                                {p.name}
                              </span>
                            </div>
                            <span className="text-xs font-mono font-bold text-white">
                              ₹{p.price.toLocaleString('en-IN')}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Icon */}
            <Link
              to="/shop?filter=wishlist"
              className="relative p-2.5 rounded-full text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
              title="Private Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-[#C6A45E] text-[#0B0C0E] text-[9px] font-bold flex items-center justify-center font-mono">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Private Bag Icon with Live Counter */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full text-stone-300 hover:text-white hover:bg-white/5 transition-colors"
              title="Open Private Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#C6A45E] text-[#0B0C0E] text-[10px] font-bold flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* White (Light) / Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-[#C6A45E]/50 bg-white/5 hover:bg-white/10 text-stone-200 transition-all text-xs font-mono"
              title={`Switch to ${theme === 'light' ? 'Obsidian Dark' : 'Alabaster White'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#C6A45E]" />
                  <span className="hidden sm:inline font-bold">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline font-bold">White</span>
                </>
              )}
            </button>

            {/* MEMBER AUTH STATE // LOGGED OUT VS LOGGED IN */}
            {isAuthenticated && user ? (
              // LOGGED IN MEMBER PILL & DROPDOWN
              <div ref={userMenuRef} className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-full bg-[#C6A45E]/15 hover:bg-[#C6A45E]/25 border border-[#C6A45E]/50 text-[#C6A45E] transition-all shadow-md group"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="w-5 h-5 rounded-full object-cover border border-[#C6A45E]"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-[#C6A45E] text-[#0B0C0E] text-[10px] font-bold flex items-center justify-center font-mono">
                      {firstName.charAt(0)}
                    </span>
                  )}
                  <span className="font-mono text-xs font-bold tracking-wider uppercase">
                    ✦ {firstName}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#C6A45E] opacity-75" />
                </button>

                {/* Member Dropdown Menu */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2.5 w-72 bg-[#14161A] border border-[#C6A45E]/40 rounded-2xl shadow-2xl p-4 z-50 text-left backdrop-blur-xl"
                    >
                      {/* Member Badge Header */}
                      <div className="pb-3 border-b border-white/10 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-[#C6A45E] uppercase font-bold tracking-wider">
                            {user.membershipTier}
                          </span>
                          <span className="text-[9px] font-mono text-stone-400">
                            {user.serialNumber}
                          </span>
                        </div>
                        <h4 className="font-condensed font-bold text-base text-white uppercase">
                          {user.fullName}
                        </h4>
                        <p className="text-[11px] text-stone-400 font-mono truncate">
                          {user.email}
                        </p>
                      </div>

                      {/* Saved Address Preview */}
                      <div className="py-2.5 border-b border-white/10 text-xs font-mono">
                        <div className="flex items-center gap-1.5 text-stone-400 text-[10px] uppercase font-bold mb-0.5">
                          <MapPin className="w-3 h-3 text-[#C6A45E]" />
                          <span>Saved Residence:</span>
                        </div>
                        <p className="text-white text-[11px] truncate">
                          {user.address}, {user.city}
                        </p>
                      </div>

                      {/* Quick Nav Actions */}
                      <div className="py-2 space-y-1 text-xs font-condensed font-bold uppercase tracking-wider">
                        <Link
                          to="/track"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-stone-200 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5 text-[#C6A45E]" />
                          <span>Live Order Tracking</span>
                        </Link>
                        <Link
                          to="/shop?filter=wishlist"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-stone-200 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <Heart className="w-3.5 h-3.5 text-rose-400" />
                          <span>Saved Allocations ({wishlist.length})</span>
                        </Link>
                        <Link
                          to="/checkout"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-stone-200 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Handover Desk</span>
                        </Link>
                      </div>

                      {/* Sign Out */}
                      <div className="pt-2 border-t border-white/10">
                        <button
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 text-xs font-mono font-bold transition-colors uppercase"
                        >
                          <span>Sign Out</span>
                          <LogOut className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              // LOGGED OUT SIGN IN / JOIN VAULT BUTTONS
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-full text-stone-300 hover:text-white text-xs font-condensed font-bold uppercase tracking-wider transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-1.5 rounded-full bg-[#C6A45E] hover:bg-[#d8b874] text-[#0B0C0E] font-condensed font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:scale-105"
                >
                  Join Vault
                </Link>
              </div>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-stone-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#14161A] border-t border-white/10 px-6 py-6 space-y-4 font-condensed font-bold text-base tracking-widest uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="block text-white hover:text-[#C6A45E]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-4 border-t border-white/10 flex items-center gap-3">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-white/10 text-rose-300 font-mono text-xs uppercase font-bold"
              >
                Sign Out ({firstName})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex-1 py-2 rounded-xl text-center border border-white/20 text-white text-xs uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="flex-1 py-2 rounded-xl text-center bg-[#C6A45E] text-[#0B0C0E] text-xs uppercase font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Join Vault
                </Link>
              </>
            )}
          </div>

          {/* Mobile Theme Switcher */}
          <div className="pt-2">
            <button
              onClick={toggleTheme}
              className="w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between text-xs font-mono text-stone-200"
            >
              <span>Theme Mode:</span>
              <span className="flex items-center gap-1.5 font-bold text-[#C6A45E]">
                {theme === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
                <span>{theme === 'dark' ? 'Obsidian Dark' : 'Alabaster White'}</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
