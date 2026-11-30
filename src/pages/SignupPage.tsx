import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  ShieldCheck,
  Award,
  Navigation,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  MapPin,
  KeyRound,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup, demoLogin } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Jaipur');
  const [password, setPassword] = useState('');
  const [invitationCode, setInvitationCode] = useState('AURELIA2026');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Return to previous page if redirect query param exists
  const searchParams = new URLSearchParams(location.search);
  const redirectTarget = searchParams.get('redirect') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in your full name, email, and security password.');
      return;
    }

    if (password.length < 6) {
      setError('Security passkey must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      await signup({
        fullName,
        email,
        mobile: mobile || '+91 98290 73910',
        address: address || 'Civil Lines Enclave',
        city: city || 'Jaipur',
        state: 'Rajasthan',
        pincode: '302001',
        invitationCode,
        password
      });

      navigate(redirectTarget);
    } catch (err) {
      setError('An error occurred during verification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoVip = () => {
    demoLogin();
    navigate(redirectTarget);
  };

  return (
    <div className="w-full min-h-[90vh] bg-[#0B0C0E] text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#14161A]">
        
        {/* ========================================================
            LEFT ~45%: OBSIDIAN GOLD SHOWCASE & PRIVILEGE MANIFESTO
            ======================================================== */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0B0C0E] via-[#121418] to-[#171920] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden">
          {/* Subtle Ambient Gold Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A45E]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Crest Wordmark */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-[#C6A45E] flex items-center justify-center text-[#C6A45E] font-condensed font-bold text-xl shadow-lg">
                MA
              </div>
              <div>
                <span className="font-condensed font-bold text-xl tracking-[0.2em] uppercase text-white block leading-none">
                  MAISON AURELIA
                </span>
                <span className="text-[9px] font-mono text-[#C6A45E] uppercase tracking-widest font-bold">
                  PRIVATE ATELIER CLIENT ACCESS
                </span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C6A45E] font-bold block mb-2">
                INVITE-ONLY COLLECTOR PRIVILEGES
              </span>
              <h2 className="font-condensed font-black text-3xl sm:text-4xl uppercase text-white leading-tight tracking-tight">
                Enter the Private Vault
              </h2>
              <p className="text-xs text-stone-300 font-sans leading-relaxed mt-2">
                Membership unlocks limited allocation runs, private Swiss tourbillons, bespoke Tuscan leathercraft, and priority armored delivery across India.
              </p>
            </div>

            {/* Serialized Benefits List */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-[#C6A45E]/40 flex items-center justify-center text-[#C6A45E] flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-condensed font-bold text-xs uppercase tracking-wider text-white">
                    Strictly Direct-to-Collector
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Never sold on Amazon, Flipkart, or third-party retail stores.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-[#C6A45E]/40 flex items-center justify-center text-[#C6A45E] flex-shrink-0 mt-0.5">
                  <Navigation className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-condensed font-bold text-xs uppercase tracking-wider text-white">
                    Armored Maybach Handover
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Complimentary doorstep delivery with live GPS telemetry and biometric OTP.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-[#C6A45E]/40 flex items-center justify-center text-[#C6A45E] flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-condensed font-bold text-xs uppercase tracking-wider text-white">
                    Titanium Provenance Plate
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Individually numbered certificate stamped with your member allocation ID.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Demo Login Pill */}
          <div className="pt-8 relative z-10 border-t border-white/10 mt-6">
            <span className="text-[10px] font-mono text-stone-400 block mb-2 uppercase">
              Presenting or testing the app?
            </span>
            <button
              type="button"
              onClick={handleDemoVip}
              className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-[#C6A45E] text-stone-200 hover:text-black font-mono font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 border border-white/15 hover:border-[#C6A45E]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6A45E] group-hover:text-black" />
              <span>1-Click VIP Founder Demo Sign-In</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            RIGHT ~55%: CRISP LUXURY REGISTRATION FORM
            ======================================================== */}
        <div className="lg:col-span-7 bg-[#16181E] p-8 sm:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="font-condensed font-black text-2xl uppercase tracking-tight text-white">
                  Private Client Dossier
                </h3>
                <p className="text-xs text-stone-400 font-mono mt-0.5">
                  Complete registration to view active private allocations.
                </p>
              </div>

              <Link
                to={`/login${redirectTarget !== '/' ? `?redirect=${encodeURIComponent(redirectTarget)}` : ''}`}
                className="text-xs font-mono font-bold text-[#C6A45E] hover:underline uppercase tracking-wider"
              >
                Already a Member? Sign In →
              </Link>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                  Client Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya S. Singhania"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                  />
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Email & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="collector@heritage.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                    />
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Mobile Number (SMS Telemetry)
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="+91 98290 73910"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                    />
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>
              </div>

              {/* Delivery Address & City */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Private Estate Address
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. The Rathore Villa, Jacob Road"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                    />
                    <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Sector / City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#14161A] border border-white/15 text-xs text-white focus:outline-none focus:border-[#C6A45E] cursor-pointer"
                  >
                    <option value="Jaipur">Jaipur (Civil Lines)</option>
                    <option value="New Delhi">New Delhi (Lutyens')</option>
                    <option value="Mumbai">Mumbai (Malabar Hill)</option>
                    <option value="Bengaluru">Bengaluru (Lavelle Rd)</option>
                  </select>
                </div>
              </div>

              {/* Password & Invitation Code */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Security Password *
                  </label>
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

                <div>
                  <label className="block text-[11px] font-mono text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                    Invitation Code (Hint: AURELIA2026)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="AURELIA2026"
                      value={invitationCode}
                      onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-[#C6A45E]/50 text-xs font-mono font-bold text-[#C6A45E] placeholder-stone-500 focus:outline-none focus:border-[#C6A45E]"
                    />
                    <KeyRound className="w-4 h-4 text-[#C6A45E] absolute left-3 top-3" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 block mt-1">
                    ✓ Grants VIP Founder Tier Status
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl bg-[#C6A45E] hover:bg-[#d8b874] text-[#0B0C0E] font-condensed font-bold text-sm tracking-widest uppercase transition-all shadow-xl flex items-center justify-center gap-2 mt-2 hover:scale-[1.01]"
              >
                {isLoading ? (
                  <span>Verifying Dossier…</span>
                ) : (
                  <>
                    <span>REGISTER CLIENT MEMBERSHIP</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Encrypted Session • GDPR & ISO-27001 Certified</span>
            </span>
            <span>Maison Aurelia Protocol</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SignupPage;
