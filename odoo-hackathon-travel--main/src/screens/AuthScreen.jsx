import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Globe, Eye, EyeOff, Lock, Mail, ArrowRight, Check, Play, X, Video } from 'lucide-react';

export default function AuthScreen({ onLoginSuccess }) {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const payload = isSignup ? { name, email, password } : { email, password };

      const response = await fetch(`http://127.0.0.1:5001${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Authentication Failed');
        return;
      }

      onLoginSuccess(data.user, isSignup);
    } catch (err) {
      console.error(err);
      alert('Could not connect to API Server. Running offline fallback...');

      const defaultName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
      const assignedRole = email.toLowerCase().includes('admin') ? 'Admin' : 'Premium Traveler';
      onLoginSuccess({
        name: isSignup ? (name || defaultName) : defaultName,
        email: email,
        role: assignedRole,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${isSignup ? name : defaultName}&backgroundColor=e2e8f0`
      }, isSignup);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-3 sm:p-6 lg:p-8">

      {/* Auth Card Container */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-slate-200 min-w-0">

        {/* Left Column: Inspiring Destination Visual */}
        <div className="relative min-h-[200px] sm:min-h-[300px] lg:min-h-[600px] flex flex-col justify-between p-6 sm:p-10 lg:p-12 text-white bg-slate-900 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
            alt="Yosemite Valley Lake"
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

          {/* Top Logo */}
          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shadow-lg font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-white">
              Globe<span className="text-[#38BDF8]">Trotter</span>
            </span>
          </div>

          {/* Tagline Content */}
          <div className="relative z-10 space-y-3 sm:space-y-4 my-auto py-6 sm:py-8">
            <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-white/20 backdrop-blur-md text-white border border-white/30">
              EMPOWERING PERSONALIZED TRAVEL
            </span>
            <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-white leading-tight">
              Plan your journey. <br className="hidden sm:inline" />
              <span className="text-[#38BDF8]">Create unforgettable</span> experiences.
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-md hidden sm:block">
              Discover multi-city destinations, calculate real-time budgets, and build interactive day-by-day itineraries with ease.
            </p>
          </div>

          {/* Bottom Testimonial Quote */}
          <div className="relative z-10 text-[10px] sm:text-xs text-slate-300 font-mono flex items-center justify-between border-t border-white/20 pt-3">
            <span>DREAM. PLAN. EXPLORE.</span>
            <span>24k+ ACTIVE TRAVELERS</span>
          </div>
        </div>

        {/* Right Column: Authentication Card */}
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">

          <div>
            <div className="mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-3xl font-heading font-bold text-[#0F172A]">
                {isSignup ? 'Create an Account' : 'Welcome back'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {isSignup ? 'Sign up to start planning your multi-city adventure.' : 'Enter your credentials to access your saved trips.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

              {/* Full Name (Only for Signup) */}
              {isSignup && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Riyon Patel"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#0F172A] font-body text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="traveler@globetrotter.io"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#0F172A] font-body text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-heading font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[#0F172A] font-body text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-2 touch-target"
                    aria-label="Toggle Password Visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 font-medium touch-target">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-[#0284C7] focus:ring-[#0284C7]"
                  />
                  <span>Remember me</span>
                </label>

                <button type="button" className="text-[#0284C7] font-semibold hover:underline touch-target">
                  Forgot Password?
                </button>
              </div>

              {/* Primary Login Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl btn-ocean font-heading font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg touch-target"
              >
                <span>{isSignup ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>

            {/* Social Login Divider */}
            <div className="my-5 sm:my-6 flex items-center gap-3">
              <div className="h-px bg-slate-200 flex-1" />
              <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase">Or continue with</span>
              <div className="h-px bg-slate-200 flex-1" />
            </div>

            {/* Google / Social Login */}
            <button
              onClick={() => onLoginSuccess({ name: 'Tanisha Gupta', email: 'tanisha@gmail.com', role: 'Premium Traveler' })}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 font-heading font-semibold text-xs sm:text-sm text-[#0F172A] flex items-center justify-center gap-3 transition-colors touch-target"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Hackathon Demo Pitch Button */}
            <button
              onClick={() => setShowDemoModal(true)}
              className="w-full mt-3 py-3 px-4 rounded-xl border border-fuchsia-200 bg-fuchsia-50 hover:bg-fuchsia-100 font-heading font-semibold text-xs sm:text-sm text-fuchsia-700 flex items-center justify-center gap-2 transition-colors touch-target"
            >
              <Video className="w-5 h-5 text-red-600" />
              <span>Watch Project Pitch Video</span>
            </button>
          </div>

          {/* Toggle Signup/Login Footer */}
          <div className="pt-5 border-t border-slate-100 text-center text-xs text-slate-600 mt-4">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="text-[#0284C7] font-bold hover:underline touch-target"
            >
              {isSignup ? 'Sign in' : 'Sign up'}
            </button>
          </div>

        </div>

      </div>

      {/* Demo Video Modal Overlay */}
      {showDemoModal && createPortal(
        <div className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden flex flex-col relative animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-900">
              <div className="flex items-center gap-3">
                <Play className="w-5 h-5 text-fuchsia-400" />
                <h3 className="font-heading font-bold text-white text-lg">Hackathon Project Demo</h3>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors touch-target outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative w-full h-[50vh] sm:h-[65vh] min-h-[250px] bg-black flex items-center justify-center rounded-b-3xl overflow-hidden">
              <video
                src="/demo-video.mp4"
                controls
                autoPlay
                className="w-full h-full object-contain"
                poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}

