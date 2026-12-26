'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import type { LoginInput } from '@/lib/types';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>();

  async function onSubmit(data: LoginInput) {
    try {
      const response = await authApi.login(data);
      login(response.token, response.user);
      toast.success('Welcome back!');
      router.push('/admin');
    } catch {
      toast.error('Invalid email or password.');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-warm-100 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-700 rounded-xl flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-bold text-2xl font-display">M</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-primary-800">Admin Login</h1>
          <p className="text-sm text-warm-500 mt-1">Mahir Realtors Dashboard</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4 border-t-4 border-t-secondary-400">
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Email</label>
            <input
              {...register('email', { required: 'Email is required' })}
              type="email"
              autoComplete="email"
              className="input"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Password</label>
            <input
              {...register('password', { required: 'Password is required' })}
              type="password"
              autoComplete="current-password"
              className="input"
            />
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:bg-warm-400"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
