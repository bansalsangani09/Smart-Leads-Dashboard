import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authApi } from '../api/authApi';
import { registerSchema } from '../validations/authSchema';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Footer } from '../components/layout/Footer';
import { UserPlus, TrendingUp, Sparkles, ShieldCheck, BarChart3, Zap, Sun, Moon, Shield, User, Star, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface RegisterProps {
  toggleDarkMode?: () => void;
  darkMode?: boolean;
}

export const Register: React.FC<RegisterProps> = ({ toggleDarkMode, darkMode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'Admin' | 'Sales User'>('Sales User');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = registerSchema.validate({ name, email, password, role }, { abortEarly: false });
    if (error) {
      const validationErrors: { [key: string]: string } = {};
      error.details.forEach((detail) => {
        if (detail.context?.key) {
          validationErrors[detail.context.key] = detail.message;
        }
      });
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      const data = await authApi.register({ name, email, password, role });
      login(data);
      toast.success('Successfully registered!');
      navigate('/dashboard');
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      setErrors({ server: errorMsg });
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      {/* Left AI Visual Showcase Panel (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gray-950 overflow-hidden flex-col justify-between p-12">
        {/* AI Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity scale-105 transform hover:scale-100 transition-transform duration-1000"
          style={{ backgroundImage: `url('/auth_bg.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        <div className="absolute inset-0 bg-indigo-950/20 backdrop-blur-[2px]" />

        {/* Top Brand Tag */}
        <div className="relative z-10 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 ring-1 ring-white/20">
            <TrendingUp className="text-white stroke-[2.5]" size={20} />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-white tracking-tight">Smart Leads</span>
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30 flex items-center gap-1">
              <Sparkles size={10} /> Pro
            </span>
          </div>
        </div>

        {/* Center Marketing Headline */}
        <div className="relative z-10 max-w-lg space-y-6 my-auto">
          <h1 className="text-4xl xl:text-5xl font-black text-white tracking-tight leading-tight">
            Join the next generation of <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">high-performing sales teams.</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed">
            Create an account to manage leads, track conversions, and benchmark performance on our live agent leaderboard.
          </p>

          {/* Feature Badges */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-3 text-sm text-gray-200 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10">
              <Zap className="text-indigo-400 shrink-0" size={18} />
              <span>Instant account setup & lead assignment</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-200 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10">
              <ShieldCheck className="text-emerald-400 shrink-0" size={18} />
              <span>Granular permissions for Admin & Sales Roles</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-200 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/10">
              <BarChart3 className="text-purple-400 shrink-0" size={18} />
              <span>Live performance stats & lead export suite</span>
            </div>
          </div>
        </div>

        {/* Bottom Rating/Trust Badge */}
        <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-indigo-500 ring-2 ring-gray-950 flex items-center justify-center text-xs font-bold text-white">JD</div>
              <div className="w-8 h-8 rounded-full bg-purple-500 ring-2 ring-gray-950 flex items-center justify-center text-xs font-bold text-white">AS</div>
              <div className="w-8 h-8 rounded-full bg-emerald-500 ring-2 ring-gray-950 flex items-center justify-center text-xs font-bold text-white">MK</div>
            </div>
            <span className="text-xs text-gray-300 font-medium pl-2">Trusted by 2,500+ sales reps</span>
          </div>
          <div className="flex items-center space-x-1 text-amber-400">
            <Star size={14} className="fill-amber-400" />
            <Star size={14} className="fill-amber-400" />
            <Star size={14} className="fill-amber-400" />
            <Star size={14} className="fill-amber-400" />
            <Star size={14} className="fill-amber-400" />
            <span className="text-xs text-gray-300 font-bold ml-1">5.0</span>
          </div>
        </div>
      </div>

      {/* Right Form Container */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-12 lg:p-16 relative">
        {/* Top Header with Theme Toggle & Mobile Logo */}
        <div className="flex justify-between items-center w-full max-w-md mx-auto">
          <div className="flex items-center space-x-2 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <TrendingUp size={16} />
            </div>
            <span className="font-bold text-gray-900 dark:text-white text-lg">Smart Leads</span>
          </div>

          {toggleDarkMode && (
            <button
              onClick={toggleDarkMode}
              className="ml-auto p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>
          )}
        </div>

        {/* Form Card Container */}
        <div className="w-full max-w-md mx-auto my-auto py-8 animate-page-entrance">
          <div className="bg-white dark:bg-gray-900/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-200/80 dark:border-gray-800/80 transition-colors">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Create an account
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Get started with Smart Leads OS in seconds.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {errors.server && (
                <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 rounded-xl text-sm border border-rose-200 dark:border-rose-800/60 animate-shake flex items-center gap-2">
                  <span className="shrink-0">⚠️</span>
                  <span>{errors.server}</span>
                </div>
              )}

              <Input
                label="Full Name"
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                placeholder="John Doe"
                required
              />

              <Input
                label="Email Address"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                placeholder="you@company.com"
                required
              />

              <Input
                label="Password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                placeholder="••••••••"
                required
              />

              {/* Interactive Role Selector Cards */}
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Account Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('Sales User')}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      role === 'Sales User'
                        ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-600 dark:border-indigo-400 ring-1 ring-indigo-600 dark:ring-indigo-400'
                        : 'bg-white dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div className={`p-2 rounded-lg ${role === 'Sales User' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                        <User size={16} />
                      </div>
                      {role === 'Sales User' && <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">Sales User</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Status updates</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('Admin')}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      role === 'Admin'
                        ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-600 dark:border-indigo-400 ring-1 ring-indigo-600 dark:ring-indigo-400'
                        : 'bg-white dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div className={`p-2 rounded-lg ${role === 'Admin' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                        <Shield size={16} />
                      </div>
                      {role === 'Admin' && <CheckCircle2 size={16} className="text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">Admin</p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Full CRUD & export</p>
                    </div>
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 font-bold"
                isLoading={loading}
              >
                <UserPlus size={18} className="mr-2" /> Register Account
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  Sign in here →
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full max-w-md mx-auto">
          <Footer />
        </div>
      </div>
    </div>
  );
};

