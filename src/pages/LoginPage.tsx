import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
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
import { useTheme } from '../context/ThemeContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, demoLogin, loginWithGoogle, demoGoogleLogin, showToast } = useAuth();
  const { theme } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchParams = new URLSearchParams(location.search);
  const redirectTarget = searchParams.get('redirect') || '/';

  const googleClientId = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_GOOGLE_CLIENT_ID;
  const isGoogleConfigured = Boolean(googleClientId && googleClientId !== 'placeholder-client-id');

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
    } catch {
      setError('Invalid credentials. Please verify or use the 1-click Demo Login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoVip = () => {
    demoLogin();
    navigate(redirectTarget);
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      const ok = await loginWithGoogle(credentialResponse.credential);
      if (ok) navigate(redirectTarget);
    }
  };

  const handleGoogleError = () => {
    showToast('Google Sign-In was cancelled or failed.');
  };

  return (
    <div className="w-full min-h-[85vh] bg-[#FAFAFA] dark:bg-[#0B0C0E] text-[#0B0C10] dark:text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none transition-colors duration-300 font-ui">
      <div className="max-w-md w-full bg-white dark:bg-[#14161A] border border-stone-200 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden transition-colors duration-300">
        
        {/* Subtle Ambient Gold Radial Glow */}
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-48 h-48 bg-[#C6A45E]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          
          {/* Header Crest */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-white/5 border border-[#C6A45E] flex items-center justify-center mx-auto text-[#C6A45E] font-condensed font-bold text-2xl shadow-xl">
              MA
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C6A45E] font-bold block">
              PRIVATE VAULT IDENTIFICATION
            </span>
            <h2 className="font-condensed font-black text-3xl uppercase tracking-tight text-[#0B0C10] dark:text-white">
              Member Sign-In
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-sans">
              Enter your credentials to manage allocations & live GPS tracking.
            </p>
          </div>

          {/* GOOGLE SIGN-IN INTEGRATION */}
          <div className="space-y-2">
            {isGoogleConfigured ? (
              <div className="flex justify-center w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  theme={theme === 'dark' ? 'filled_black' : 'outline'}
                  shape="pill"
                  text="continue_with"
                  width="100%"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    demoGoogleLogin();
                    navigate(redirectTarget);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 dark:bg-white/10 dark:hover:bg-white/15 text-stone-800 dark:text-white border border-stone-300 dark:border-white/20 font-sans font-semibold text-xs transition-all flex items-center justify-center gap-2.5 shadow-sm hover:scale-[1.01]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>
                <p className="text-[10px] text-stone-400 font-mono text-center">
                  ✦ Google OAuth Active • 1-Click Secure Sign-In
                </p>
              </div>
            )}
          </div>

          {/* 1-Click Demo VIP Button (Hero Presentation Shortcut) */}
          <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-gradient-to-r dark:from-[#1E222B] dark:to-[#161820] border border-[#C6A45E]/40 text-center space-y-2 shadow-sm">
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
            <span className="text-[9px] font-mono text-stone-500 dark:text-stone-400 block">
              Instant login as Devraj S. Rathore (VIP Founder Tier)
            </span>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-stone-200 dark:border-white/10" />
            <span className="bg-white dark:bg-[#14161A] px-3 text-[10px] font-mono text-stone-400 uppercase">
              OR LOGIN WITH PASSWORD
            </span>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-mono text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                Client Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="devraj.rathore@heritage-office.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                />
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold">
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
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                />
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-stone-400 hover:text-stone-600 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-stone-500 dark:text-stone-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded bg-stone-100 dark:bg-white/10 border-stone-300 dark:border-white/20 accent-[#C6A45E]"
                />
                <span>Remember Session</span>
              </label>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                SSL 256-Bit
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-[#0B0C0E] hover:bg-[#C6A45E] dark:bg-white dark:hover:bg-[#C6A45E] text-white hover:text-[#0B0C0E] dark:text-[#0B0C0E] dark:hover:text-black font-condensed font-bold text-sm tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2"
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
          <div className="pt-4 border-t border-stone-200 dark:border-white/10 text-center">
            <span className="text-xs text-stone-500 dark:text-stone-400 font-sans">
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
