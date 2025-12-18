import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Car, ArrowRight } from 'lucide-react';
import { AuthView } from '../types';
import * as AuthApi from '../api/auth';

interface LoginScreenProps {
  onNavigate: (view: AuthView) => void;
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { accessToken } = await AuthApi.login(email, password);
      localStorage.setItem('accessToken', accessToken);
      onLoginSuccess();
    } catch (err: any) {
      alert(err?.message ?? 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-white">
      {/* Left Side - Visual & Branding (Hidden on mobile, visible on lg screens) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/90 z-10" />
        
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2500&auto=format&fit=crop" 
          alt="Luxury Car" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
        />

        <div className="relative z-20 flex flex-col justify-between w-full p-12 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600/20 backdrop-blur-md p-3 rounded-xl border border-blue-500/30">
              <Car className="w-8 h-8 text-blue-400" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Autosold</span>
          </div>

          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-bold leading-tight">
              Drive your dream car today.
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Join the world's premier automotive marketplace. Buy, sell, and discover exclusive vehicles curated just for you.
            </p>
            
            <div className="flex gap-4 pt-4">
               <div className="flex -space-x-4">
                  {[1,2,3,4].map((i) => (
                    <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900" src={`https://picsum.photos/100/100?random=${i}`} alt="User" />
                  ))}
               </div>
               <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1">
                    <span className="font-bold">4.9/5</span>
                    <div className="flex text-yellow-400 text-sm">★★★★★</div>
                  </div>
                  <span className="text-xs text-slate-400">from 10k+ happy drivers</span>
               </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm text-slate-400/80">
            <p>© 2024 Autosold Inc.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 lg:p-24 bg-white relative">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="bg-blue-600 p-2 rounded-lg">
               <Car className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Autosold</span>
          </div>

          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back</h2>
            <p className="text-slate-500">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer select-none">
                  Remember me
                </label>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(AuthView.FORGOT_PASSWORD)}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline focus:outline-none"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all duration-200 ${
                isLoading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500">Or continue with</span>
              </div>
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-xl shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all"
            >
              <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
                <path
                  d="M12.0003 20.45C16.667 20.45 20.5836 16.5333 20.5836 11.8667H12.0003V20.45Z"
                  fill="#4285F4"
                />
                <path
                  d="M12.0003 3.55C6.91698 3.55 2.66699 7.46666 2.66699 11.8667H12.0003V3.55Z"
                  fill="#34A853"
                />
                <path
                  d="M20.5836 11.8667C20.5836 7.46666 16.667 3.55 12.0003 3.55V11.8667H20.5836Z"
                  fill="#FBBC05"
                />
                <path
                  d="M2.66699 11.8667C2.66699 16.5333 6.91698 20.45 12.0003 20.45V11.8667H2.66699Z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </button>
          </form>

          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-slate-600">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate(AuthView.REGISTER)}
                className="font-semibold text-blue-600 hover:text-blue-700 transition-colors hover:underline decoration-2 underline-offset-2"
              >
                Register for free
              </button>
            </p>
            
            <button 
              onClick={() => onNavigate(AuthView.ADMIN_LOGIN)}
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors mt-2"
            >
              Admin Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};