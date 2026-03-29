'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { api } from '@/lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', inquiryType: 'general' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [f]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.submitInquiry(form);
      setSent(true);
    } catch { /* fail silently for demo */ setSent(true); }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">
        <section className="py-20 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-accent -right-40 top-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Get in Touch</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Contact <span className="gradient-text">Pandhare Classes</span>
              </h1>
              <p className="text-muted text-lg">Have questions about admissions, courses, or anything else? We&apos;d love to hear from you.</p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-6">
                {[
                  { icon: MapPin, title: 'Address', lines: ['Ganpati Mandir Hall', 'Lonar Galli, 423401 Yeola', 'Maharashtra, India'] },
                  { icon: Phone, title: 'Phone', lines: ['+91 98765 43210'] },
                  { icon: Mail, title: 'Email', lines: ['info@pandhareclasses.com'] },
                  { icon: Clock, title: 'Hours', lines: ['Mon-Sat: 7:00 AM - 9:00 PM', 'Sunday: Closed'] },
                ].map((item) => (
                  <AnimatedSection key={item.title} direction="left">
                    <div className="premium-card p-6 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/15 to-transparent flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                        {item.lines.map((l) => <p key={l} className="text-muted text-sm">{l}</p>)}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              {/* Contact Form */}
              <AnimatedSection direction="right" className="lg:col-span-3">
                <div className="premium-card p-8">
                  {sent ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                      <p className="text-muted">We&apos;ve received your inquiry and will get back to you soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-muted mb-1.5 block">Your Name *</label>
                          <input value={form.name} onChange={update('name')} className="input-premium" placeholder="Full name" required />
                        </div>
                        <div>
                          <label className="text-sm text-muted mb-1.5 block">Email</label>
                          <input type="email" value={form.email} onChange={update('email')} className="input-premium" placeholder="you@example.com" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-muted mb-1.5 block">Phone</label>
                          <input value={form.phone} onChange={update('phone')} className="input-premium" placeholder="Phone number" />
                        </div>
                        <div>
                          <label className="text-sm text-muted mb-1.5 block">Inquiry Type</label>
                          <select value={form.inquiryType} onChange={update('inquiryType')} className="input-premium">
                            <option value="general">General</option>
                            <option value="admission">Admission</option>
                            <option value="fee">Fee Related</option>
                            <option value="suggestion">Suggestion</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-muted mb-1.5 block">Subject</label>
                        <input value={form.subject} onChange={update('subject')} className="input-premium" placeholder="Subject" />
                      </div>
                      <div>
                        <label className="text-sm text-muted mb-1.5 block">Message *</label>
                        <textarea value={form.message} onChange={update('message')} rows={5} className="input-premium resize-none" placeholder="Your message..." required />
                      </div>
                      <button type="submit" disabled={loading} className="btn-glow flex items-center gap-2 disabled:opacity-50">
                        {loading ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
