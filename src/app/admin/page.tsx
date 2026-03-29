'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/lib/store';
import { api } from '@/lib/api';
import Navbar from '@/components/Navbar';
import { Users, CreditCard, TrendingUp, Bell, Calendar, BarChart2, Plus, Search, Filter, Edit2, Trash2, X, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Demo data
const demoSummary = { totalStudents: 45, activeEnrollments: 72, totalRevenue: 185000, pendingFees: 92000 };
const demoStudents = [
  { id: 2, first_name: 'Rahul', last_name: 'Sharma', email: 'rahul@example.com', phone: '9876500001', standard_name: '8th Standard', is_active: true },
  { id: 3, first_name: 'Priya', last_name: 'Patil', email: 'priya@example.com', phone: '9876500002', standard_name: '8th Standard', is_active: true },
  { id: 4, first_name: 'Amit', last_name: 'Deshmukh', email: 'amit@example.com', phone: '9876500003', standard_name: '9th Standard', is_active: true },
  { id: 5, first_name: 'Sneha', last_name: 'Jadhav', email: 'sneha@example.com', phone: '9876500004', standard_name: '9th Standard', is_active: true },
  { id: 6, first_name: 'Rohit', last_name: 'More', email: 'rohit@example.com', phone: '9876500005', standard_name: '10th Standard', is_active: true },
];
const demoStandardData = [
  { standard: '8th Std', students: 18, collected: 72000, pending: 28000 },
  { standard: '9th Std', students: 15, collected: 65000, pending: 35000 },
  { standard: '10th Std', students: 12, collected: 48000, pending: 29000 },
];
const demoPending = [
  { first_name: 'Sneha', last_name: 'Jadhav', standard_name: '9th', course_name: '9th Science', remaining_amount: 10000, due_date: '2026-03-31' },
  { first_name: 'Rohit', last_name: 'More', standard_name: '10th', course_name: '10th Science', remaining_amount: 6000, due_date: '2026-03-31' },
  { first_name: 'Priya', last_name: 'Patil', standard_name: '8th', course_name: '8th Mathematics', remaining_amount: 4000, due_date: '2026-03-31' },
];
const COLORS = ['#6366f1', '#d4a853', '#22c55e', '#ef4444'];

export default function AdminDashboard() {
  const { user, hydrate } = useAuthStore();
  const router = useRouter();
  const [tab, setTab] = useState<'overview' | 'students' | 'fees' | 'announcements'>('overview');
  const [search, setSearch] = useState('');
  const [newAnn, setNewAnn] = useState({ title: '', content: '', type: 'general' });
  const [showAnnForm, setShowAnnForm] = useState(false);
  const [summary, setSummary] = useState(demoSummary);
  const [students, setStudents] = useState(demoStudents);

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin' && user.role !== 'teacher') { router.push('/dashboard'); }
    api.getAnalyticsSummary().then(setSummary).catch(() => {});
    api.getStudents().then(setStudents).catch(() => {});
  }, [user, router]);

  const filteredStudents = students.filter(s =>
    `${s.first_name} ${s.last_name} ${s.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const pieData = demoStandardData.map(d => ({ name: d.standard, value: d.students }));

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold">Admin <span className="gradient-text">Dashboard</span></h1>
            <p className="text-muted mt-1">Manage students, fees, and institute operations</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: Users, label: 'Total Students', value: summary.totalStudents, color: 'text-accent-light', bg: 'from-accent/20 to-accent/5' },
              { icon: BookOpen, label: 'Active Enrollments', value: summary.activeEnrollments, color: 'text-success', bg: 'from-success/20 to-success/5' },
              { icon: CreditCard, label: 'Revenue Collected', value: `₹${summary.totalRevenue.toLocaleString()}`, color: 'text-gold', bg: 'from-gold/20 to-gold/5' },
              { icon: CreditCard, label: 'Pending Fees', value: `₹${summary.pendingFees.toLocaleString()}`, color: 'text-warning', bg: 'from-warning/20 to-warning/5' },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} className="premium-card p-5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-muted text-xs mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 p-1 rounded-xl bg-surface/50 w-fit overflow-x-auto">
            {(['overview', 'students', 'fees', 'announcements'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${tab === t ? 'bg-gold/10 text-gold' : 'text-muted hover:text-foreground'}`}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {tab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 premium-card p-6">
                <h3 className="font-semibold mb-4">Fee Collection by Standard</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={demoStandardData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="standard" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip contentStyle={{ background: '#1a2540', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '0.75rem', color: '#e8ecf4' }} />
                      <Bar dataKey="collected" name="Collected" fill="#22c55e" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="premium-card p-6">
                <h3 className="font-semibold mb-4">Students by Standard</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50} paddingAngle={5}>
                        {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1a2540', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '0.75rem', color: '#e8ecf4' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4">
                  {pieData.map((d, i) => (
                    <span key={d.name} className="flex items-center gap-1.5 text-xs text-muted">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} /> {d.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Students Tab */}
          {tab === 'students' && (
            <div className="premium-card overflow-hidden">
              <div className="p-4 flex items-center gap-4 border-b border-white/5">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)}
                    className="input-premium pl-10 !py-2 text-sm" placeholder="Search students..." />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Name', 'Email', 'Phone', 'Standard', 'Status'].map(h => (
                        <th key={h} className="text-left text-xs text-muted font-medium p-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((s) => (
                      <tr key={s.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 text-sm font-medium">{s.first_name} {s.last_name}</td>
                        <td className="p-4 text-sm text-muted">{s.email}</td>
                        <td className="p-4 text-sm text-muted">{s.phone}</td>
                        <td className="p-4"><span className="px-2 py-1 rounded-lg bg-accent/10 text-accent-light text-xs">{s.standard_name}</span></td>
                        <td className="p-4"><span className={`px-2 py-1 rounded-lg text-xs ${s.is_active ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>{s.is_active ? 'Active' : 'Inactive'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Fees Tab */}
          {tab === 'fees' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-warning">⚠️ Pending Fee Dues</h3>
              <div className="premium-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        {['Student', 'Standard', 'Course', 'Remaining', 'Due Date'].map(h => (
                          <th key={h} className="text-left text-xs text-muted font-medium p-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {demoPending.map((p, i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                          <td className="p-4 text-sm font-medium">{p.first_name} {p.last_name}</td>
                          <td className="p-4 text-sm text-muted">{p.standard_name}</td>
                          <td className="p-4 text-sm text-muted">{p.course_name}</td>
                          <td className="p-4 text-sm font-medium text-warning">₹{p.remaining_amount.toLocaleString()}</td>
                          <td className="p-4 text-sm text-muted">{new Date(p.due_date).toLocaleDateString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Announcements Tab */}
          {tab === 'announcements' && (
            <div className="space-y-6">
              <button onClick={() => setShowAnnForm(true)} className="btn-glow flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4" /> New Announcement
              </button>

              {showAnnForm && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="premium-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Create Announcement</h3>
                    <button onClick={() => setShowAnnForm(false)} className="text-muted hover:text-foreground"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="space-y-4">
                    <input value={newAnn.title} onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                      className="input-premium" placeholder="Announcement title" />
                    <textarea value={newAnn.content} onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
                      rows={4} className="input-premium resize-none" placeholder="Announcement content..." />
                    <div className="flex gap-4">
                      <select value={newAnn.type} onChange={(e) => setNewAnn({ ...newAnn, type: e.target.value })} className="input-premium w-48">
                        <option value="general">General</option>
                        <option value="exam">Exam</option>
                        <option value="holiday">Holiday</option>
                        <option value="event">Event</option>
                        <option value="result">Result</option>
                        <option value="urgent">Urgent</option>
                      </select>
                      <button onClick={async () => {
                        try { await api.createAnnouncement(newAnn); setShowAnnForm(false); setNewAnn({ title: '', content: '', type: 'general' }); } catch {}
                      }} className="btn-glow text-sm">Publish</button>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="space-y-3">
                {[
                  { title: 'Welcome to Academic Year 2025-26', type: 'general', content: 'Classes begin from June 15, 2025.', is_pinned: true },
                  { title: 'Outstanding Board Results!', type: 'result', content: '95% students scored above 80%.', is_pinned: true },
                  { title: 'Unit Test 1 Schedule Released', type: 'exam', content: 'July 20-25, 2025.', is_pinned: false },
                ].map((a, i) => (
                  <div key={i} className="premium-card p-4 flex items-start gap-4">
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      a.type === 'urgent' ? 'bg-danger' : a.type === 'exam' ? 'bg-red-400' : a.type === 'result' ? 'bg-success' : 'bg-accent-light'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">{a.title}</h4>
                        {a.is_pinned && <span className="text-[10px] bg-gold/10 text-gold px-1.5 py-0.5 rounded">Pinned</span>}
                      </div>
                      <p className="text-muted text-xs mt-1">{a.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
