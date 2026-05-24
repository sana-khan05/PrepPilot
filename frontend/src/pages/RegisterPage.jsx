import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Zap,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {

  const { register } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'candidate',
  });

  const [showPass, setShowPass] = useState(false);

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (errors[e.target.name]) {

      setErrors((prev) => ({
        ...prev,
        [e.target.name]: '',
      }));
    }
  };

  // OLD VALIDATE FUNCTION DELETE
const validate = () => {

  const e = {};

  // First Name Validation
  if (!form.firstName.trim()) {
    e.firstName = 'First name is required';
  }

  else if (!/^[A-Za-z\s]+$/.test(form.firstName)) {
    e.firstName = 'Only alphabets allowed';
  }

  else if (form.firstName.trim().length < 2) {
    e.firstName = 'Minimum 2 characters required';
  }

  // Last Name Validation
  if (!form.lastName.trim()) {
    e.lastName = 'Last name is required';
  }

  else if (!/^[A-Za-z\s]+$/.test(form.lastName)) {
    e.lastName = 'Only alphabets allowed';
  }

  else if (form.lastName.trim().length < 2) {
    e.lastName = 'Minimum 2 characters required';
  }

  // Email Validation
  if (!form.email.trim()) {
    e.email = 'Email is required';
  }

  else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
  ) {
    e.email = 'Enter valid email format';
  }

  // Password Validation
  if (!form.password) {
    e.password = 'Password is required';
  }

  else if (form.password.length < 8) {
    e.password = 'At least 8 characters';
  }

  else if (
    !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)
  ) {
    e.password =
      'Must contain uppercase, lowercase & number';
  }

  return e;
};

  const handleSubmit = async (e) => {

    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {

      const data = await register(form);

      const dest =
        data.user.role === 'recruiter'
          ? '/recruiter'
          : '/dashboard';

      navigate(dest);

    } catch (err) {

      const msg =
        err.response?.data?.message ||
        'Registration failed. Try again.';

      toast.error(msg);

      if (err.response?.data?.errors) {

        const fieldErrors = {};

        err.response.data.errors.forEach((e) => {
          fieldErrors[e.field] = e.message;
        });

        setErrors(fieldErrors);
      }

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-slate-50 flex">

      {/* LEFT SECTION */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-slate-50">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">

            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-sm">
              <Zap className="w-5 h-5 text-white" fill="currentColor" />
            </div>

            <span className="font-bold text-slate-800 text-xl">
              Prep
              <span className="text-emerald-500">Pilot</span>
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-slate-900 mb-1">
            Create your account
          </h1>

          <p className="text-slate-500 text-sm mb-8">
            Start your AI-powered interview journey today.
          </p>

          {/* Role Toggle */}
          <div className="flex gap-2 p-1 bg-slate-100 border border-slate-200 rounded-xl mb-8">

            {['candidate', 'recruiter'].map((role) => (

              <button
                key={role}
                type="button"
                onClick={() =>
                  setForm((p) => ({ ...p, role }))
                }
                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all duration-200

                ${
                  form.role === role
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'text-slate-600 hover:text-black'
                }
                `}
              >
                {role === 'candidate'
                  ? '🎓 Candidate'
                  : '🏢 Recruiter'}
              </button>
            ))}
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* NAME ROW */}
            <div className="grid grid-cols-2 gap-4">

              {/* FIRST NAME */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  First Name
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Aliza"
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-black placeholder-slate-400 outline-none transition-all

                  ${
                    errors.firstName
                      ? 'border-red-400'
                      : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
                  }
                  `}
                />

                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>

              {/* LAST NAME */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Zain"
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-black placeholder-slate-400 outline-none transition-all

                  ${
                    errors.lastName
                      ? 'border-red-400'
                      : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
                  }
                  `}
                />

                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* EMAIL */}
            <div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 rounded-xl border bg-white text-black placeholder-slate-400 outline-none transition-all

                ${
                  errors.email
                    ? 'border-red-400'
                    : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
                }
                `}
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 8 chars, 1 upper, 1 number"
                  className={`w-full px-4 py-3 rounded-xl border bg-white text-black placeholder-slate-400 outline-none transition-all pr-12

                  ${
                    errors.password
                      ? 'border-red-400'
                      : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
                  }
                  `}
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-black"
                >
                  {showPass
                    ? <EyeOff className="w-5 h-5" />
                    : <Eye className="w-5 h-5" />
                  }
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-emerald-200"
            >

              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}

            </button>
          </form>

          {/* LOGIN */}
          <p className="text-center text-slate-500 text-sm mt-7">

            Already have an account?{' '}

            <Link
              to="/login"
              className="text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              Sign in
            </Link>

          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div
        className="hidden lg:flex w-[420px] bg-gradient-to-br from-emerald-500 to-teal-600
        flex-col justify-between px-12 py-14 relative overflow-hidden"
      >

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative">

          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" fill="currentColor" />
          </div>

          <span className="font-bold text-white text-xl tracking-tight">
            PrepPilot
          </span>
        </div>

        {/* Content */}
        <div className="relative space-y-8">

          <div>

            <h2 className="text-3xl font-bold text-white leading-tight mb-3">
              Land your dream
              <br />
              job faster.
            </h2>

            <p className="text-emerald-100 text-sm leading-relaxed">
              AI-powered interview practice, smart resume analysis,
              and real-time feedback tailored for your success.
            </p>
          </div>

          <div className="space-y-4">

            {[
              {
                emoji: '📊',
                title: 'ATS Resume Scoring',
                desc: 'See exactly why your resume gets filtered out',
              },

              {
                emoji: '🎤',
                title: 'AI Interview Practice',
                desc: 'Adaptive questions based on your resume',
              },

              {
                emoji: '📈',
                title: 'Performance Analytics',
                desc: 'Track your improvement over time',
              },

              {
                emoji: '🎯',
                title: 'Skill Gap Analysis',
                desc: 'Know exactly what to learn next',
              },

            ].map(({ emoji, title, desc }) => (

              <div
                key={title}
                className="flex gap-3 items-start"
              >

                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0 text-base">
                  {emoji}
                </div>

                <div>

                  <p className="text-sm font-semibold text-white">
                    {title}
                  </p>

                  <p className="text-xs text-emerald-200 mt-0.5">
                    {desc}
                  </p>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-emerald-200 text-xs relative">
          © 2026 PrepPilot. All rights reserved.
        </p>
      </div>
    </div>
  );
}