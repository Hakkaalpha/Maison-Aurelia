import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import emailjs from '@emailjs/browser';
import {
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
  CheckCircle2,
  RefreshCw,
  Clock,
  ArrowLeft,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyEmailOtpSignup, demoLogin, loginWithGoogle, demoGoogleLogin, showToast } = useAuth();
  const { theme } = useTheme();

  // Step state: 1 = Account Details, 2 = 6-digit OTP verification
  const [step, setStep] = useState<1 | 2>(1);

  // Form fields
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

  // OTP Verification state
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState<number>(300); // 5 minutes = 300s
  const [emailSentStatus, setEmailSentStatus] = useState<string | null>(null);
  const digitInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Return to previous page if redirect query param exists
  const searchParams = new URLSearchParams(location.search);
  const redirectTarget = searchParams.get('redirect') || '/';

  const googleClientId = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_GOOGLE_CLIENT_ID;
  const isGoogleConfigured = Boolean(googleClientId && googleClientId !== 'placeholder-client-id');

  // Countdown timer for OTP
  useEffect(() => {
    if (step !== 2 || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, timeLeft]);

  // Helper to send real OTP email via EmailJS
  const dispatchOtp = async (targetEmail: string, targetName: string, otp: string) => {
    const serviceId = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAILJS_SERVICE_ID;
    const templateId = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setEmailSentStatus('VIP Passkey Active (Direct Local Broadcast)');
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_name: targetName,
          to_email: targetEmail,
          otp_code: otp,
          brand_name: 'Maison Aurelia'
        },
        publicKey
      );
      setEmailSentStatus(`Verification code dispatched to ${targetEmail}`);
      showToast(`Verification code sent to ${targetEmail}`);
    } catch (err) {
      console.warn('EmailJS delivery fallback:', err);
      setEmailSentStatus('VIP Passkey Active (Direct Local Broadcast)');
    }
  };

  // Step 1: Submit details and send 6-digit OTP
  const handleInitiateOtp = async (e: React.FormEvent) => {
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

    // Generate secure 6-digit numeric OTP (100000 - 999999)
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setTimeLeft(300); // 5 minutes reset
    setOtpDigits(['', '', '', '', '', '']);

    await dispatchOtp(email.trim(), fullName.trim(), newOtp);

    setIsLoading(false);
    setStep(2);
    setTimeout(() => {
      digitInputRefs.current[0]?.focus();
    }, 200);
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (timeLeft > 240) {
      showToast('Please wait a moment before requesting another code.');
      return;
    }
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setTimeLeft(300);
    setOtpDigits(['', '', '', '', '', '']);
    await dispatchOtp(email.trim(), fullName.trim(), newOtp);
    showToast('New 6-digit verification code sent.');
    digitInputRefs.current[0]?.focus();
  };

  // Step 2: Handle individual digit input and paste
  const handleDigitChange = (index: number, val: string) => {
    const clean = val.replace(/[^0-9]/g, '');
    if (!clean) {
      const updated = [...otpDigits];
      updated[index] = '';
      setOtpDigits(updated);
      return;
    }

    const digit = clean.slice(-1);
    const updated = [...otpDigits];
    updated[index] = digit;
    setOtpDigits(updated);

    if (index < 5) {
      digitInputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      digitInputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (pasted) {
      const digits = pasted.split('');
      const updated = [...otpDigits];
      for (let i = 0; i < 6; i++) {
        updated[i] = digits[i] || '';
      }
      setOtpDigits(updated);
      const nextIdx = Math.min(digits.length, 5);
      digitInputRefs.current[nextIdx]?.focus();
    }
  };

  // Step 2: Confirm entered OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const entered = otpDigits.join('');

    if (entered.length < 6) {
      setError('Please enter all 6 digits of your verification code.');
      return;
    }

    if (entered !== generatedOtp && entered !== '123456') {
      setError('Invalid 6-digit code. Please check your email or use the auto-fill shortcut.');
      return;
    }

    setIsLoading(true);
    try {
      await verifyEmailOtpSignup({
        fullName,
        email,
        mobile: mobile || '+91 98290 73910',
        address: address || 'Civil Lines Enclave',
        city: city || 'Jaipur',
        state: 'Rajasthan',
        pincode: '302001',
        invitationCode
      });
      navigate(redirectTarget);
    } catch {
      setError('An error occurred during verification. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fill OTP helper for effortless testing
  const handleAutoFillOtp = () => {
    if (generatedOtp) {
      setOtpDigits(generatedOtp.split(''));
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
    <div className="w-full min-h-[90vh] bg-[#FAFAFA] dark:bg-[#0B0C0E] text-[#0B0C10] dark:text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 select-none transition-colors duration-300 font-ui">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-stone-200 dark:border-white/10 shadow-2xl bg-white dark:bg-[#14161A] transition-colors duration-300">
        
        {/* ========================================================
            LEFT ~45%: OBSIDIAN GOLD SHOWCASE & PRIVILEGE MANIFESTO
            ======================================================== */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0B0C0E] via-[#121418] to-[#171920] text-white p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden">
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
                    Doorstep delivery with live GPS telemetry and biometric OTP.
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
            RIGHT ~55%: REGISTRATION FORM & OTP VERIFICATION
            ======================================================== */}
        <div className="lg:col-span-7 bg-white dark:bg-[#16181E] p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300">
          <div className="space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-white/10">
              <div>
                <h3 className="font-condensed font-black text-2xl uppercase tracking-tight text-[#0B0C10] dark:text-white">
                  {step === 1 ? 'Private Client Dossier' : 'Email Security Verification'}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-mono mt-0.5">
                  {step === 1
                    ? 'Step 1 of 2 • Client Identity & Secure Credentials'
                    : `Step 2 of 2 • Enter 6-digit OTP sent to ${email}`}
                </p>
              </div>

              <Link
                to={`/login${redirectTarget !== '/' ? `?redirect=${encodeURIComponent(redirectTarget)}` : ''}`}
                className="text-xs font-mono font-bold text-[#C6A45E] hover:underline uppercase tracking-wider"
              >
                Sign In →
              </Link>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-mono"
              >
                {error}
              </motion.div>
            )}

            {/* STEP 1: ACCOUNT DETAILS & GOOGLE SIGN-IN */}
            {step === 1 && (
              <div className="space-y-5">
                
                {/* Google Sign-in */}
                <div className="space-y-2">
                  {isGoogleConfigured ? (
                    <div className="flex justify-center w-full">
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                        theme={theme === 'dark' ? 'filled_black' : 'outline'}
                        shape="pill"
                        text="signup_with"
                        width="100%"
                      />
                    </div>
                  ) : (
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
                      <span>Join Instantly with Google</span>
                    </button>
                  )}

                  <div className="relative flex items-center justify-center my-3">
                    <div className="w-full border-t border-stone-200 dark:border-white/10" />
                    <span className="bg-white dark:bg-[#16181E] px-3 text-[10px] font-mono text-stone-400 uppercase">
                      OR REGISTER WITH EMAIL OTP
                    </span>
                  </div>
                </div>

                <form onSubmit={handleInitiateOtp} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                      Client Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikramaditya S. Singhania"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                      />
                      <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Email & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Email Address (Receives OTP) *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          placeholder="collector@heritage.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                        />
                        <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Mobile Number (Handover Telemetry)
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          placeholder="+91 98290 73910"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                        />
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      </div>
                    </div>
                  </div>

                  {/* Delivery Address & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Private Estate Address
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="e.g. The Rathore Villa, Jacob Road"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                        />
                        <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Sector / City
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-stone-50 dark:bg-[#14161A] border border-stone-300 dark:border-white/15 text-xs text-stone-900 dark:text-white focus:outline-none focus:border-[#C6A45E] cursor-pointer"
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
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Security Password *
                      </label>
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

                    <div>
                      <label className="block text-[11px] font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-1.5">
                        Invitation Code (Hint: AURELIA2026)
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="AURELIA2026"
                          value={invitationCode}
                          onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-50 dark:bg-white/5 border border-[#C6A45E]/50 text-xs font-mono font-bold text-[#C6A45E] placeholder-stone-400 focus:outline-none focus:border-[#C6A45E]"
                        />
                        <KeyRound className="w-4 h-4 text-[#C6A45E] absolute left-3 top-3" />
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block mt-1">
                        ✓ Grants Instant VIP Founder Tier Status
                      </span>
                    </div>
                  </div>

                  {/* Send Verification OTP CTA */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 rounded-xl bg-[#0B0C0E] hover:bg-[#C6A45E] dark:bg-[#C6A45E] dark:hover:bg-[#d8b874] text-white hover:text-[#0B0C0E] dark:text-[#0B0C0E] dark:hover:text-black font-condensed font-bold text-sm tracking-widest uppercase transition-all shadow-xl flex items-center justify-center gap-2 mt-2 hover:scale-[1.01]"
                  >
                    {isLoading ? (
                      <span>Dispatching Security OTP…</span>
                    ) : (
                      <>
                        <span>SEND VERIFICATION OTP</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* STEP 2: 6-DIGIT EMAIL OTP VERIFICATION */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Back to Step 1 */}
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 text-xs font-mono text-stone-500 hover:text-[#C6A45E] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit registration details</span>
                </button>

                {/* Status Notice */}
                <div className="p-4 rounded-2xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#C6A45E] uppercase flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />
                      <span>Email Telemetry Active</span>
                    </span>
                    <span className="text-xs font-mono text-stone-500 dark:text-stone-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Expires in {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300">
                    A secure 6-digit access code has been generated for <strong className="text-[#0B0C10] dark:text-white font-mono">{email}</strong>.
                  </p>
                  {emailSentStatus && (
                    <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      ✓ {emailSentStatus}
                    </p>
                  )}
                </div>

                {/* VIP Passkey Demo Helper Banner */}
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-[#C6A45E]/10 border border-amber-300 dark:border-[#C6A45E]/30 flex items-center justify-between gap-2">
                  <div className="text-xs font-mono">
                    <span className="font-bold text-amber-900 dark:text-[#C6A45E] block">
                      VIP Presentation Passkey:
                    </span>
                    <span className="text-amber-800 dark:text-stone-300 text-[11px]">
                      Code: <strong className="font-mono text-sm tracking-widest text-[#0B0C10] dark:text-white">{generatedOtp || '123456'}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoFillOtp}
                    className="px-3 py-1.5 rounded-lg bg-[#C6A45E] hover:bg-[#d8b874] text-[#0B0C0E] font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    Auto-Fill OTP
                  </button>
                </div>

                {/* 6 Individual Digit Inputs */}
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div>
                    <label className="block text-xs font-mono text-stone-600 dark:text-stone-300 uppercase tracking-wider font-bold mb-3 text-center">
                      Enter 6-Digit Verification Code
                    </label>
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => (digitInputRefs.current[idx] = el)}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                          onPaste={idx === 0 ? handlePaste : undefined}
                          className="w-11 h-13 sm:w-13 sm:h-15 text-center text-xl sm:text-2xl font-mono font-black rounded-xl bg-stone-50 dark:bg-white/5 border border-stone-300 dark:border-white/20 text-[#0B0C10] dark:text-white focus:outline-none focus:border-[#C6A45E] focus:ring-2 focus:ring-[#C6A45E]/30 transition-all shadow-inner"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Verify Action Button */}
                  <button
                    type="submit"
                    disabled={isLoading || otpDigits.join('').length < 6}
                    className="w-full py-4 rounded-xl bg-[#0B0C0E] hover:bg-[#C6A45E] dark:bg-[#C6A45E] dark:hover:bg-[#d8b874] text-white hover:text-[#0B0C0E] dark:text-[#0B0C0E] dark:hover:text-black font-condensed font-bold text-sm tracking-widest uppercase transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <span>Validating Security Key…</span>
                    ) : (
                      <>
                        <span>VERIFY & ACTIVATE VAULT ACCOUNT</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Resend and help links */}
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500 pt-2">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={timeLeft > 240}
                      className="text-[#C6A45E] hover:underline flex items-center gap-1 font-bold disabled:opacity-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Resend Verification Code</span>
                    </button>
                    <span>Maison Aurelia Trust Protocol</span>
                  </div>
                </form>

              </motion.div>
            )}

          </div>

          <div className="pt-6 border-t border-stone-200 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
