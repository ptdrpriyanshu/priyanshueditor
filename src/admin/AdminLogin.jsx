import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, User, AlertCircle, ArrowRight, ShieldCheck, Film } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const AdminLogin = () => {
  const { user, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      window.location.href = '/admin/dashboard';
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please provide both username and password.');
      return;
    }

    setIsLoading(true);
    try {
      await login(username.trim(), password);
      // Navigate to dashboard
      window.location.href = '/admin/dashboard';
    } catch (err) {
      setError(err.message || 'Login failed. Please verify your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] text-[#F8FAFC] flex flex-col justify-center items-center px-4 sm:px-6 relative overflow-hidden">
      {/* Background cinematic glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#38BDF8]/8 rounded-full blur-[140px] pointer-events-none" />

      {/* Container */}
      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-10 h-10 rounded-xl bg-[#111827] border border-[#29243A] flex items-center justify-center group-hover:border-[#8B5CF6] transition-colors shadow-inner">
              <span className="font-display font-black text-lg text-[#8B5CF6]">P</span>
            </div>
            <span className="font-display font-black tracking-wider text-[#F8FAFC] text-lg">
              {siteConfig.fullName}
            </span>
          </a>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC]">
            Portfolio <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Admin Portal</span>
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1.5 font-mono">
            Authorized Personnel Only • Secure Server Authentication
          </p>
        </div>

        {/* Card */}
        <div className="p-8 rounded-2xl bg-[#111827] border border-[#29243A] shadow-2xl backdrop-blur-md">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs animate-shake">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="admin-username" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                Admin Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="admin-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0B0B12] border border-[#29243A] text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2">
                Admin Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0B0B12] border border-[#29243A] text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] transition-colors text-sm"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#8B5CF6]/30 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#29243A] flex items-center justify-between text-xs text-[#A1A1AA]">
            <a href="/" className="hover:text-[#38BDF8] transition-colors flex items-center gap-1">
              <span>← Back to Website</span>
            </a>
            <span className="flex items-center gap-1 font-mono text-[11px] text-gray-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>HttpOnly Cookies</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
