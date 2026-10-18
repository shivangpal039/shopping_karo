import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

import { roleLogin } from '../api/auth.js';

export const Loginrole = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Role passed from previous page via state, fallback to "seller"
  const targetRole = location.state?.role || 'seller';

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit =async (e) => {
    e.preventDefault();
    setError('');

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);

    try {
        await roleLogin({
            role: targetRole,
            password:password,
        });

        const destination = targetRole === 'deliverypartner' ? '/delivery' : '/seller';
      navigate(destination);
    } catch (err) {
        const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Invalid password. Please try again.';
      setError(message);
        
    }finally {
      // 4. Reset loading state
      setLoading(false);
    }

  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Lock size={22} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 capitalize">
            {targetRole} Login
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Confirm your account password to proceed to your portal
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label 
                htmlFor="password" 
                className="text-sm font-medium text-gray-700"
              >
                Account Password
              </label>
              <Link 
                to="/forgot-password" 
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot?
              </Link>
            </div>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span>Verifying...</span>
            ) : (
              <>
                <span>Access Dashboard</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-6 border-t border-gray-100 pt-4 text-center">
          <p className="text-xs text-gray-500">
            Switching accounts?{' '}
            <button 
              onClick={() => navigate('/login')} 
              className="text-blue-600 hover:underline font-medium cursor-pointer"
            >
              Sign in with another email
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};