'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/lib/store';
import { api } from '@/lib/api';
import Navbar from '@/components/Navbar';
import { BookOpen, CreditCard, TrendingUp, Calendar, Bell, LogOut, User, ChevronRight, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface Enrollment { course_name: string; subject: string; standard_name: string; total_fees: number; amount_paid: number; remaining_amount: number; fee_status: string; }
interface Progress { exam_name: string; marks_obtained: number; total_marks: number; percentage: number; grade: string; subject: string; }

// Demo data for offline
const demoEnrollments: Enrollment[] = [
  { course_name: '10th Science', subject: 'Science', standard_name: '10th Standard', total_fees: 12000, amount_paid: 6000, remaining_amount: 6000, fee_status: 'partial' },
  { course_name: '10th Mathematics', subject: 'Mathematics', standard_name: '10th Standard', total_fees: 12000, amount_paid: 12000, remaining_amount: 0, fee_status: 'paid' },
];
const demoProgress: Progress[] = [
  { exam_name: 'Unit Test 1', marks_obtained: 85, total_marks: 100, percentage: 85, grade: 'A', subject: 'Science' },
  { exam_name: 'Mid Term', marks_obtained: 78, total_marks: 100, percentage: 78, grade: 'A', subject: 'Science' },
  { exam_name: 'Unit Test 2', marks_obtained: 92, total_marks: 100, percentage: 92, grade: 'A+', subject: 'Science' },
  { exam_name: 'Unit Test 1', marks_obtained: 72, total_marks: 100, percentage: 72, grade: 'B', subject: 'Mathematics' },
  { exam_name: 'Mid Term', marks_obtained: 88, total_marks: 100, percentage: 88, grade: 'A', subject: 'Mathematics' },
  { exam_name: 'Unit Test 2', marks_obtained: 95, total_marks: 100, percentage: 95, grade: 'A+', subject: 'Mathematics' },
];

const demoAnnouncements = [
  { id: 1, title: 'Unit Test 2 Results Published', type: 'result', published_at: '2025-12-01' },
  { id: 2, title: 'Christmas Break: Dec 25 - Jan 1', type: 'holiday', published_at: '2025-12-20' },
  { id: 3, title: 'Pre-Board Preparation Tips', type: 'general', published_at: '2025-12-15' },
];

export default function StudentDashboard() {
  const { user, hydrate, logout } = useAuthStore();
  const router = useRouter();
  const [enrollments, setEnrollments] = useState<Enrollment[]>(demoEnrollments);
  const [progress, setProgress] = useState<Progress[]>(demoProgress);
  const [tab, setTab] = useState<'overview' | 'progress' | 'fees'>('overview');

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!user) return;
    if (user.role === 'admin' || user.role === 'teacher') { router.push('/admin'); return; }
    api.getMyEnrollments().then(setEnrollments).catch(() => {});
    api.getProgress().then(setProgress).catch(() => {});
  }, [user, router]);

  const totalFees = enrollments.reduce((s, e) => s + (e.total_fees || 0), 0);
  const totalPaid = enrollments.reduce((s, e) => s + (e.amount_paid || 0), 0);
  const avgPercentage = progress.length > 0 ? Math.round(progress.reduce((s, p) => s + p.percentage, 0) / progress.length) : 0;

  const chartData = progress.reduce<Record<string, any>>((acc, p) => {
    if (!acc[p.exam_name]) acc[p.exam_name] = { name: p.exam_name };
    acc[p.exam_name][p.subject] = p.percentage;
    return acc;
  }, {});

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold">Welcome back, <span className="gradient-text">{user?.name || 'Student'}</span></h1>
            <p className="text-muted mt-1">Here&apos;s your academic overview</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: BookOpen, label: 'Enrolled Courses', value: enrollments.length, color: 'text-accent-light' },
              { icon: TrendingUp, label: 'Avg Performance', value: `${avgPercentage}%`, color: 'text-success' },
              { icon: CreditCard, label: 'Fees Paid', value: `₹${totalPaid.toLocaleString()}`, color: 'text-gold' },
              { icon: CreditCard, label: 'Remaining', value: `₹${(totalFees - totalPaid).toLocaleString()}`, color: totalFees - totalPaid > 0 ? 'text-warning' : 'text-success' },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} className="premium-card p-5">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-muted text-xs mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 p-1 rounded-xl bg-surface/50 w-fit">
            {(['overview', 'progress', 'fees'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t ? 'bg-gold/10 text-gold' : 'text-muted hover:text-foreground'}`}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {tab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart */}
              <div className="lg:col-span-2 premium-card p-6">
                <h3 className="font-semibold mb-4">Performance Trend</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={Object.values(chartData)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip contentStyle={{ background: '#1a2540', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '0.75rem', color: '#e8ecf4' }} />
                      <Bar dataKey="Science" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Mathematics" fill="#d4a853" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Announcements */}
              <div className="premium-card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-gold" /> Latest Updates</h3>
                <div className="space-y-3">
                  {demoAnnouncements.map(a => (
                    <div key={a.id} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <p className="text-sm font-medium">{a.title}</p>
                      <p className="text-xs text-muted mt-1">{new Date(a.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'progress' && (
            <div className="premium-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left text-xs text-muted font-medium p-4">Exam</th>
                      <th className="text-left text-xs text-muted font-medium p-4">Subject</th>
                      <th className="text-left text-xs text-muted font-medium p-4">Marks</th>
                      <th className="text-left text-xs text-muted font-medium p-4">Percentage</th>
                      <th className="text-left text-xs text-muted font-medium p-4">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {progress.map((p, i) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 text-sm font-medium">{p.exam_name}</td>
                        <td className="p-4 text-sm text-muted">{p.subject}</td>
                        <td className="p-4 text-sm">{p.marks_obtained}/{p.total_marks}</td>
                        <td className="p-4"><span className={`text-sm font-medium ${p.percentage >= 80 ? 'text-success' : p.percentage >= 60 ? 'text-warning' : 'text-danger'}`}>{p.percentage}%</span></td>
                        <td className="p-4"><span className="px-2 py-1 rounded-lg bg-gold/10 text-gold text-xs font-medium">{p.grade}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'fees' && (
            <div className="space-y-4">
              {enrollments.map((e, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="premium-card p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">{e.course_name}</h3>
                      <p className="text-muted text-sm">{e.standard_name} · {e.subject}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-xs text-muted">Paid</p>
                        <p className="text-lg font-bold text-success">₹{(e.amount_paid || 0).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted">Remaining</p>
                        <p className={`text-lg font-bold ${(e.remaining_amount || 0) > 0 ? 'text-warning' : 'text-success'}`}>₹{(e.remaining_amount || 0).toLocaleString()}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        e.fee_status === 'paid' ? 'bg-success/10 text-success' : e.fee_status === 'partial' ? 'bg-warning/10 text-warning' : 'bg-danger/10 text-danger'
                      }`}>{e.fee_status}</span>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-4 h-2 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-1000"
                      style={{ width: `${e.total_fees ? (e.amount_paid / e.total_fees) * 100 : 0}%` }} />
                  </div>
                </motion.div>
              ))}
              <Link href="/payment" className="btn-glow inline-flex items-center gap-2">
                Make Payment <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
