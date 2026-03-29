'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, User, Phone, ArrowRight, Building } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuthStore } from '@/lib/store';

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '', standardId: '', parentName: '', parentPhone: '', schoolName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuthStore();

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const data = await api.register({
        firstName: form.firstName, lastName: form.lastName, email: form.email,
        phone: form.phone, password: form.password, role: 'student',
        standardId: form.standardId ? parseInt(form.standardId) : undefined,
        parentName: form.parentName, parentPhone: form.parentPhone, schoolName: form.schoolName,
      });
      login(data.user, data.token);
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
      <div className="orb w-[500px] h-[500px] bg-gold -top-40 -left-40" />
      <div className="orb w-[400px] h-[400px] bg-accent -bottom-40 -right-40" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="w-full max-w-lg relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg shadow-gold/20">
              <GraduationCap className="w-6 h-6 text-navy" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Join Pandhare Classes</h1>
          <p className="text-muted">Register as a new student for 2025-26</p>
        </div>

        <div className="premium-card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted mb-1.5 block">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input value={form.firstName} onChange={update('firstName')} className="input-premium pl-10" placeholder="First name" required />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted mb-1.5 block">Last Name</label>
                <input value={form.lastName} onChange={update('lastName')} className="input-premium" placeholder="Last name" required />
              </div>
            </div>

            <div>
              <label className="text-sm text-muted mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input type="email" value={form.email} onChange={update('email')} className="input-premium pl-10" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted mb-1.5 block">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input value={form.phone} onChange={update('phone')} className="input-premium pl-10" placeholder="Phone number" />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted mb-1.5 block">Standard</label>
                <select value={form.standardId} onChange={update('standardId')} className="input-premium">
                  <option value="">Select standard</option>
                  <option value="1">8th Standard</option>
                  <option value="2">9th Standard</option>
                  <option value="3">10th Standard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted mb-1.5 block">School Name</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input value={form.schoolName} onChange={update('schoolName')} className="input-premium pl-10" placeholder="Your school name" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted mb-1.5 block">Parent Name</label>
                <input value={form.parentName} onChange={update('parentName')} className="input-premium" placeholder="Parent name" />
              </div>
              <div>
                <label className="text-sm text-muted mb-1.5 block">Parent Phone</label>
                <input value={form.parentPhone} onChange={update('parentPhone')} className="input-premium" placeholder="Parent phone" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input type="password" value={form.password} onChange={update('password')} className="input-premium pl-10" placeholder="Min 6 chars" required />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted mb-1.5 block">Confirm</label>
                <input type="password" value={form.confirmPassword} onChange={update('confirmPassword')} className="input-premium" placeholder="Confirm" required />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-glow w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-50">
              {loading ? 'Creating account...' : 'Register'} {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="text-muted text-sm text-center mt-6">
            Already registered?{' '}
            <Link href="/login" className="text-gold hover:text-gold-light transition-colors font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
