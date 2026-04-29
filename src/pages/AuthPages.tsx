import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaCar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

function InputField({
  icon: Icon, type = 'text', placeholder, value, onChange, error,
  rightElement,
}: {
  icon: React.ElementType; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; error?: string;
  rightElement?: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
        error ? 'border-red-500 bg-red-500/5' : 'border-white/10 bg-white/5 focus-within:border-blue-500'
      }`}>
        <Icon className="shrink-0 text-slate-400" size={16} />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
        />
        {rightElement}
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Invalid email format.';
    if (!password) e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err: any) {
      const msg = err.response?.data?.non_field_errors?.[0] || 'Login failed. Please try again.';
      setErrors({ general: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500">
            <FaCar size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="mt-2 text-slate-400">Sign in to your Elite Motors account</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
          {errors.general && (
            <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
              {errors.general}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <InputField icon={FaEnvelope} type="email" placeholder="Email address"
              value={email} onChange={setEmail} error={errors.email} />
            <InputField icon={FaLock} type={showPw ? 'text' : 'password'} placeholder="Password"
              value={password} onChange={setPassword} error={errors.password}
              rightElement={
                <button type="button" onClick={() => setShowPw((s) => !s)} className="text-slate-400 hover:text-white">
                  {showPw ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              }
            />
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 disabled:opacity-60"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-blue-400 hover:text-blue-300">Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', username: '', password: '', password2: '' });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const set = (key: string) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.first_name) e.first_name = 'First name is required.';
    if (!form.last_name) e.last_name = 'Last name is required.';
    if (!form.email) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email.';
    if (!form.username) e.username = 'Username is required.';
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.password !== form.password2) e.password2 = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err: any) {
      const data = err.response?.data || {};
      const mapped: Record<string, string> = {};
      Object.entries(data).forEach(([k, v]) => { mapped[k] = Array.isArray(v) ? v[0] : String(v); });
      setErrors(mapped);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500">
            <FaCar size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="mt-2 text-slate-400">Join Elite Motors today</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
          {errors.general && (
            <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
              {errors.general}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <InputField icon={FaUser} placeholder="First name" value={form.first_name} onChange={set('first_name')} error={errors.first_name} />
              </div>
              <div>
                <InputField icon={FaUser} placeholder="Last name" value={form.last_name} onChange={set('last_name')} error={errors.last_name} />
              </div>
            </div>
            <InputField icon={FaEnvelope} type="email" placeholder="Email address" value={form.email} onChange={set('email')} error={errors.email} />
            <InputField icon={FaUser} placeholder="Username" value={form.username} onChange={set('username')} error={errors.username} />
            <InputField icon={FaLock} type={showPw ? 'text' : 'password'} placeholder="Password (min 8 chars)"
              value={form.password} onChange={set('password')} error={errors.password}
              rightElement={
                <button type="button" onClick={() => setShowPw((s) => !s)} className="text-slate-400 hover:text-white">
                  {showPw ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              }
            />
            <InputField icon={FaLock} type={showPw ? 'text' : 'password'} placeholder="Confirm password"
              value={form.password2} onChange={set('password2')} error={errors.password2} />
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40 disabled:opacity-60"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
