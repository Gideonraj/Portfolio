import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Lock, Mail, AlertCircle, ArrowLeft, Shield } from 'lucide-react';

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setFieldErrors({});

    const res = await login(email.trim(), password);

    if (res.success) {
      navigate(from, { replace: true });
    } else {
      setErrorMessage(res.message);
      if (res.errors) {
        setFieldErrors(res.errors);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-portfolio-bg flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-portfolio-mocha text-white inline-flex items-center justify-center font-heading font-bold text-2xl shadow-sm mb-4">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-portfolio-espresso tracking-tight">
            Administrator Portal
          </h2>
          <p className="mt-2 text-xs md:text-sm text-portfolio-secondary">
            Sign in to manage portfolio content, projects, and inquiries.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="card-premium p-8 bg-white border border-portfolio-beige shadow-card rounded-3xl">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold font-heading">Authentication Failed</p>
                <p className="text-xs text-red-700 mt-0.5 font-sans">{errorMessage}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-espresso mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-portfolio-taupe">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="gideongideon909@gmail.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-portfolio-bg border ${
                    fieldErrors.email ? 'border-red-400' : 'border-portfolio-beige'
                  } text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20 transition-all font-sans`}
                />
              </div>
              {fieldErrors.email && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-espresso mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-portfolio-taupe">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-portfolio-bg border ${
                    fieldErrors.password ? 'border-red-400' : 'border-portfolio-beige'
                  } text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20 transition-all font-sans`}
                />
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.password}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={loading}
            >
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-portfolio-beige/70 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-portfolio-secondary hover:text-portfolio-mocha transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Public Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
