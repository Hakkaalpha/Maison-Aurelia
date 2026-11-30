import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Heart,
  ArrowRight,
  ShieldCheck,
  Lock,
  Plus,
  Minus,
  Sparkles,
  Layers
} from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FALLBACK_IMAGE } from '../data/products';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const navigate = useNavigate();
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const { showToast } = useAuth();

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(
        product.colors && product.colors.length > 0
          ? product.colors[0].name
          : 'Standard Bespoke'
      );
    }
  }, [product]);

  // Lock background body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const isWishlisted = isInWishlist(product.id);

  const handleAddBag = () => {
    addToCart(product, quantity, selectedColor);
    showToast(`Allocated ${quantity}x "${product.name}" to Private Bag`);
    onClose();
  };

  const handleAcquireNow = () => {
    addToCart(product, quantity, selectedColor);
    showToast(`Directing to Armored Checkout for "${product.name}"`);
    onClose();
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    showToast(
      isWishlisted
        ? `Removed "${product.name}" from Vault Wishlist`
        : `Vaulted "${product.name}" into Private Wishlist`
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-white dark:bg-[#101216] text-[#0B0C10] dark:text-white rounded-3xl border border-stone-200 dark:border-[#C6A45E]/30 shadow-2xl overflow-hidden z-10 my-8 transition-colors duration-300"
        >
          {/* Top Exclusivity Ribbon */}
          <div className="bg-stone-100 dark:bg-[#0B0C0E] text-[#C6A45E] px-6 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest flex items-center justify-between border-b border-stone-200 dark:border-white/5">
            <div className="flex items-center gap-2">
              <Lock className="w-3 h-3 text-[#C6A45E]" />
              <span>AURELIAPRIVE.COM EXCLUSIVE • NEVER AVAILABLE ON ANY OTHER APP</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-stone-500 dark:text-stone-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
            {/* Left: Studio Stage */}
            <div className="relative aspect-square w-full bg-stone-50 dark:bg-[#090A0D] rounded-2xl border border-stone-200 dark:border-white/10 p-8 flex items-center justify-center overflow-hidden">
              {/* Product Accent Glow */}
              <div
                className="absolute w-44 h-44 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: product.accentColor }}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-[#0B0C0E]/90 text-stone-200 border border-[#C6A45E]/40 backdrop-blur-md flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: product.accentColor }}
                  />
                  <span>{product.editionLabel}</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
                  Only {product.remaining} Remaining
                </span>
              </div>

              {/* Large Studio Image */}
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                }}
                className="max-h-full max-w-full object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.7)] hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right: Specs & Actions */}
            <div className="flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs uppercase font-mono tracking-widest font-bold text-[#C6A45E] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A45E]" />
                    <span>{product.category}</span>
                  </span>
                  <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400">
                    Serial: AU-{product.id.slice(0, 4).toUpperCase()}
                  </span>
                </div>

                <h2 className="font-condensed font-bold text-2xl sm:text-3xl text-[#0B0C10] dark:text-white uppercase tracking-tight">
                  {product.architecturalTitle || product.name}
                </h2>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 font-sans leading-relaxed">
                  {product.subtitle}
                </p>

                {/* Price Display */}
                <div className="mt-4 p-3.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400 block uppercase">
                      Private Collector Price
                    </span>
                    <span className="font-condensed font-bold text-2xl text-[#0B0C10] dark:text-white">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold">
                      IN STOCK • DIRECT DISPATCH
                    </span>
                    <span className="text-[9px] text-stone-500 dark:text-stone-400 block uppercase">
                      White-Glove Maybach Escort
                    </span>
                  </div>
                </div>

                {/* Metallurgy / Materials List */}
                <div className="mt-4 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-[#C6A45E]" />
                    <span>Atelier Metallurgy & Specs</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.materials.map((mat, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-white/10 text-stone-700 dark:text-stone-300 font-sans"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Color Variants (if available) */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
                      Selected Trim / Color: <span className="text-[#0B0C10] dark:text-white">{selectedColor}</span>
                    </span>
                    <div className="flex items-center gap-2 pt-1">
                      {product.colors.map((color, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedColor(color.name)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                            selectedColor === color.name
                              ? 'bg-stone-200 dark:bg-white/15 text-[#0B0C10] dark:text-white border-[#C6A45E] shadow-sm'
                              : 'bg-stone-100 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-white/10 hover:text-black dark:hover:text-white'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/40"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="mt-4 flex items-center gap-4">
                  <span className="text-xs font-mono text-stone-500 dark:text-stone-400 uppercase">Quantity:</span>
                  <div className="flex items-center bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-white/10 rounded-xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 text-stone-500 dark:text-stone-400 hover:text-black dark:hover:text-white transition-colors"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-mono font-bold text-[#0B0C10] dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.remaining || 5, quantity + 1))}
                      className="p-1 text-stone-500 dark:text-stone-400 hover:text-black dark:hover:text-white transition-colors"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAddBag}
                    className="flex-1 py-3 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-white/10 dark:hover:bg-white/20 border border-stone-300 dark:border-white/20 text-[#0B0C10] dark:text-white font-condensed font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#C6A45E]" />
                    <span>ADD TO PRIVATE BAG</span>
                  </button>

                  <button
                    onClick={handleToggleWishlist}
                    className={`p-3 rounded-xl border transition-all ${
                      isWishlisted
                        ? 'bg-rose-500/20 text-rose-500 border-rose-500/40'
                        : 'bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/15 text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white border-stone-200 dark:border-white/10'
                    }`}
                    title="Vault in Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleAcquireNow}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#C6A45E] hover:bg-[#D9BA77] text-[#0B0C0E] font-condensed font-bold text-sm uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <span>ACQUIRE NOW • PROCEED TO ARMORED CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Complete Atelier Dossier Link */}
                <div className="pt-2 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 border-t border-stone-200 dark:border-white/5">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C6A45E]" />
                    <span>Lifetime Atelier Warranty</span>
                  </div>
                  <Link
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="font-mono text-[#C6A45E] hover:underline flex items-center gap-1"
                  >
                    <span>Full Atelier Dossier</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
