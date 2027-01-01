import React, { useState } from 'react';
import {
  Shield,
  Eye,
  EyeOff,
  Car,
  LayoutDashboard,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { AuthUser, UserRole } from '../../types/auth';

interface LoginViewProps {
  onLogin: (user: AuthUser) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?\d{10,13}$/;

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>('driver');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [unitOrVehicle, setUnitOrVehicle] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetFormError = () => {
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanIdentifier = identifier.trim();
    const cleanName = fullName.trim();
    const cleanUnit = unitOrVehicle.trim();

    if (authMode === 'signup' && cleanName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const compactPhone = cleanIdentifier.replace(/[\s-]/g, '');
    const isValidEmail = EMAIL_PATTERN.test(cleanIdentifier);
    const isValidPhone = PHONE_PATTERN.test(compactPhone);

    if (!isValidEmail && !isValidPhone) {
      setErrorMessage('Enter a valid email address or 10-digit mobile number.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    // Derive a friendly display name when signing in with email/phone
    const derivedName =
      cleanName ||
      (isValidEmail
        ? cleanIdentifier
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase())
        : role === 'driver'
        ? 'Highway Driver'
        : 'Control Room Operator');

    window.setTimeout(() => {
      onLogin({
        id: `local-${Date.now()}`,
        name: derivedName,
        identifier: cleanIdentifier,
        role,
        unitOrVehicle:
          cleanUnit ||
          (role === 'driver' ? 'AP-16-TR-4820' : 'NHAI-AP16 Desk'),
        isDemo: false,
      });
      setPassword('');
      setIsSubmitting(false);
    }, 250);
  };

  const handleQuickDemo = (demoRole: UserRole) => {
    setErrorMessage(null);
    onLogin(
      demoRole === 'driver'
        ? {
            id: 'demo-driver',
            name: 'Ramesh Kumar',
            identifier: 'driver.demo@saferoute.local',
            role: 'driver',
            unitOrVehicle: 'AP-16-TR-4820',
            isDemo: true,
          }
        : {
            id: 'demo-authority',
            name: 'Anitha Reddy',
            identifier: 'dispatch.demo@saferoute.local',
            role: 'authority',
            unitOrVehicle: 'NHAI-AP16 Command Desk',
            isDemo: true,
          }
    );
  };

  return (
    <div className="h-screen h-dvh w-full overflow-y-auto overflow-x-hidden bg-slate-950 text-slate-100 flex flex-col">
      <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
        {/* Brand & Corridor Overview (compact on mobile, editorial split on desktop) */}
        <section className="flex flex-col justify-center lg:max-w-md space-y-4 lg:space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-950/50 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                SafeRoute AI
              </h1>
              <p className="text-xs text-slate-400">
                NH-16 Andhra Pradesh Corridor · KM 350–440
              </p>
            </div>
          </div>

          <div className="space-y-2.5 hidden sm:block">
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight [text-wrap:balance]">
              Real-time highway hazard warnings, built for speed.
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Sign in to access the distraction-free Driver HUD for advance breakdown alerts or the Highway Authority desk to coordinate patrol dispatch.
            </p>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/90 text-xs">
            <div>
              <div className="font-mono-numbers text-xl font-bold text-amber-400">
                1.5 km
              </div>
              <p className="text-slate-400 mt-0.5">
                Advance hazard warning radius
              </p>
            </div>
            <div>
              <div className="font-mono-numbers text-xl font-bold text-emerald-400">
                90 km
              </div>
              <p className="text-slate-400 mt-0.5">
                Active NH-16 pilot stretch
              </p>
            </div>
          </div>
        </section>

        {/* Auth Card */}
        <section className="w-full max-w-md mx-auto lg:mx-0 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl">
          <div className="mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {authMode === 'signin' ? 'Sign in to continue' : 'Create demo profile'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Choose your workspace and enter your details below.
            </p>
          </div>

          {/* Role Switcher */}
          <div
            role="tablist"
            aria-label="Select account role"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-950 border border-slate-800 rounded-xl mb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'driver'}
              onClick={() => {
                setRole('driver');
                resetFormError();
              }}
              className={`min-h-[44px] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                role === 'driver'
                  ? 'bg-slate-800 text-amber-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Car className="w-4 h-4 shrink-0" />
              <span>Driver App</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'authority'}
              onClick={() => {
                setRole('authority');
                resetFormError();
              }}
              className={`min-h-[44px] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                role === 'authority'
                  ? 'bg-slate-800 text-amber-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Authority Desk</span>
            </button>
          </div>

          {/* Sign In / Sign Up Mode Toggle */}
          <div className="flex items-center gap-5 border-b border-slate-800 mb-5 text-sm">
            <button
              type="button"
              onClick={() => {
                setAuthMode('signin');
                resetFormError();
              }}
              className={`pb-2.5 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                authMode === 'signin'
                  ? 'border-amber-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                resetFormError();
              }}
              className={`pb-2.5 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                authMode === 'signup'
                  ? 'border-amber-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {authMode === 'signup' && (
              <div>
                <label
                  htmlFor="login-fullname"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="login-fullname"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    resetFormError();
                  }}
                  placeholder={role === 'driver' ? 'Ramesh Kumar' : 'Anitha Reddy'}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Email or mobile number
              </label>
              <input
                id="login-identifier"
                type="text"
                inputMode="email"
                autoComplete="username"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  resetFormError();
                }}
                placeholder={
                  role === 'driver'
                    ? 'name@example.com or 9876543210'
                    : 'officer@nhai.example'
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    authMode === 'signin' ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    resetFormError();
                  }}
                  placeholder="Enter at least 6 characters"
                  className="w-full min-h-[46px] pl-3.5 pr-12 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 top-0 bottom-0 min-w-[46px] flex items-center justify-center text-slate-400 hover:text-white focus:outline-none focus-visible:text-amber-400"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {authMode === 'signup' && (
              <div>
                <label
                  htmlFor="login-unit"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  {role === 'driver'
                    ? 'Vehicle registration (optional)'
                    : 'Department or badge ID (optional)'}
                </label>
                <input
                  id="login-unit"
                  type="text"
                  value={unitOrVehicle}
                  onChange={(e) => setUnitOrVehicle(e.target.value)}
                  placeholder={
                    role === 'driver' ? 'AP-16-TR-4820' : 'NHAI-AP16-04'
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-xs text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 active:bg-amber-700 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>
                {isSubmitting
                  ? 'Signing in...'
                  : authMode === 'signin'
                  ? `Sign in to ${role === 'driver' ? 'Driver App' : 'Authority Desk'}`
                  : `Create ${role === 'driver' ? 'Driver' : 'Authority'} profile`}
              </span>
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Quick Demo Entry */}
          <div className="mt-6 pt-5 border-t border-slate-800 space-y-2.5">
            <p className="text-xs text-slate-400 text-center">
              Quick preview access (local demo session)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickDemo('driver')}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-100 flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
              >
                <Car className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="whitespace-nowrap">Driver Demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('authority')}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-100 flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="whitespace-nowrap">Authority Demo</span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-500 text-center leading-relaxed">
            Prototype mode: passwords are not transmitted or stored. Use either form or a demo button to explore SafeRoute AI.
          </p>
        </section>
      </div>
    </div>
  );
};
