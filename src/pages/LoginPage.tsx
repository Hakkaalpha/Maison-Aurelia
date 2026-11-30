import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, demoLogin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchParams = new URLSearchParams(location.search);
  const redirectTarget = searchParams.get('redirect') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please provide your client email and security password.');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      navigate(redirectTarget);
    } catch (err) {
      setError('Invalid credentials. Please verify or use the 1-click Demo Login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoVip = () => {
    demoLogin();
    navigate(redirectTarget);
  };

  return (
    <div className="w-full min-h-[85vh] bg-[#0B0C0E] text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-md w-full bg-[#14161A] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
        
        {/* Subtle Ambient Gold Radial Glow */}
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-48 h-48 bg-[#C6A45E]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          
          {/* Header Crest */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-[#C6A45E] flex items-center justify-center mx-auto text-[#C6A45E] font-condensed font-bold text-2xl shadow-xl">
              MA
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C6A45E] font-bold block">
              PRIVATE VAULT IDENTIFICATION
            </span>
            <h2 className="font-condensed font-black text-3xl uppercase tracking-tight text-white">
              Member Sign-In
            </h2>
            <p className="text-xs text-stone-400 font-sans">
              Enter your credentials to manage allocations & live GPS tracking.
            </p>
          </div>

          {/* 1-Click Demo VIP Button (Hero Presentation Shortcut) */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#1E222B] to-[#161820] border border-[#C6A45E]/40 text-center space-y-2 shadow-lg">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#C6A45E] font-bold uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A45E]" />
              <span>LIVE DEMO PRESENTATION SHORTCUT</span>
            </div>
            <button
              type="button"
              onClick={handleDemoVip}
              className="w-full py-2.5 px-4 rounded-xl bg-[#C6A45E] hover:bg-[#d8b874] text-[#0B0C0E] font-condensed font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md hover:scale-[1.01]"
            >
              <span>1-CLICK VIP FOUNDER LOGIN</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-[9px] font-mono text-stone-400 block">
              Instant login as Devraj S. Rathore (VIP Founder Tier)
            </span>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-white/10" />
            <span className="bg-[#14161A] px-3 text-[10px] font-mono text-stone-400 uppercase">
              OR LOGIN WITH CREDENTIALS
            </span>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                Client Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="devraj.rathore@heritage-office.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                />
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold">
                  Security Password
                </label>
                <span className="text-[10px] font-mono text-[#C6A45E] hover:underline cursor-pointer">
                  Forgot Code?
                </span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                />
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-stone-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-stone-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-white/10 border-white/20 accent-[#C6A45E]"
                />
                <span>Remember Session</span>
              </label>
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                SSL 256-Bit
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-white hover:bg-[#C6A45E] text-[#0B0C0E] hover:text-black font-condensed font-bold text-sm tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Authenticating…</span>
              ) : (
                <>
                  <span>AUTHENTICATE & ENTER VAULT</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Register Link */}
          <div className="pt-4 border-t border-white/10 text-center">
            <span className="text-xs text-stone-400 font-sans">
              Not a verified client yet?{' '}
            </span>
            <Link
              to={`/signup${redirectTarget !== '/' ? `?redirect=${encodeURIComponent(redirectTarget)}` : ''}`}
              className="text-xs font-mono font-bold text-[#C6A45E] hover:underline uppercase"
            >
              Request Private Invitation →
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default LoginPage;
