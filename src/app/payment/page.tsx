'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import { useAuthStore } from '@/lib/store';
import { CreditCard, Shield, CheckCircle, Smartphone, Building, CircleDollarSign, ChevronRight, Lock } from 'lucide-react';
import Link from 'next/link';

const methods = [
  { id: 'upi', label: 'UPI Payment', desc: 'Pay via Google Pay, PhonePe, Paytm', icon: Smartphone },
  { id: 'bank', label: 'Bank Transfer', desc: 'Direct bank transfer / NEFT / RTGS', icon: Building },
  { id: 'cash', label: 'Pay at Institute', desc: 'Pay in person at Pandhare Classes', icon: CircleDollarSign },
];

export default function PaymentPage() {
  const { user, hydrate } = useAuthStore();
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [amount, setAmount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => { hydrate(); }, [hydrate]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Fee Payment</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Secure <span className="gradient-text">Payment Portal</span>
            </h1>
            <p className="text-muted">Pay your fees securely online. All transactions are encrypted and protected.</p>
          </AnimatedSection>

          {success ? (
            <AnimatedSection>
              <div className="premium-card p-12 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle className="w-20 h-20 text-success mx-auto mb-6" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-3">Payment Successful!</h2>
                <p className="text-muted mb-2">Amount: <span className="text-gold font-bold">₹{parseInt(amount).toLocaleString()}</span></p>
                <p className="text-muted text-sm mb-8">Transaction ID: TXN-{Date.now()}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/dashboard" className="btn-glow flex items-center justify-center gap-2">
                    Go to Dashboard <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button onClick={() => { setSuccess(false); setAmount(''); }} className="btn-outline">
                    Make Another Payment
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Payment Form */}
              <AnimatedSection className="lg:col-span-3">
                <div className="premium-card p-8">
                  <form onSubmit={handlePayment} className="space-y-6">
                    {!user && (
                      <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                        <p className="text-warning text-sm">Please <Link href="/login" className="underline font-medium">sign in</Link> to make a payment.</p>
                      </div>
                    )}

                    <div>
                      <label className="text-sm text-muted mb-2 block">Payment Amount (₹)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gold font-bold">₹</span>
                        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                          className="input-premium pl-10 text-2xl font-bold h-16" placeholder="0" min="100" required />
                      </div>
                      <div className="flex gap-2 mt-3">
                        {[2000, 4000, 6000, 8000, 10000, 12000].map(v => (
                          <button key={v} type="button" onClick={() => setAmount(String(v))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                              amount === String(v) ? 'bg-gold/20 text-gold border border-gold/30' : 'bg-white/5 text-muted border border-white/10 hover:border-white/20'
                            }`}>₹{(v / 1000)}k</button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted mb-3 block">Payment Method</label>
                      <div className="space-y-3">
                        {methods.map(m => (
                          <button key={m.id} type="button" onClick={() => setSelectedMethod(m.id)}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                              selectedMethod === m.id ? 'border-gold/40 bg-gold/5' : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                            }`}>
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              selectedMethod === m.id ? 'bg-gold/20' : 'bg-white/5'
                            }`}>
                              <m.icon className={`w-5 h-5 ${selectedMethod === m.id ? 'text-gold' : 'text-muted'}`} />
                            </div>
                            <div className="text-left">
                              <p className={`font-medium text-sm ${selectedMethod === m.id ? 'text-foreground' : 'text-muted'}`}>{m.label}</p>
                              <p className="text-xs text-muted">{m.desc}</p>
                            </div>
                            <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selectedMethod === m.id ? 'border-gold' : 'border-white/20'
                            }`}>
                              {selectedMethod === m.id && <div className="w-2.5 h-2.5 rounded-full bg-gold" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedMethod === 'cash' && (
                      <div className="p-4 rounded-xl glass-gold">
                        <p className="text-gold text-sm font-medium mb-1">Pay at Institute</p>
                        <p className="text-muted text-xs">Visit Pandhare Classes, Ganpati Mandir Hall, Lonar Galli, Yeola to make cash payment. Receipts will be provided.</p>
                      </div>
                    )}

                    <button type="submit" disabled={processing || !amount || parseInt(amount) < 100}
                      className="btn-glow w-full flex items-center justify-center gap-2 text-base !py-4 disabled:opacity-50">
                      {processing ? (
                        <span className="flex items-center gap-2">Processing... <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} className="w-4 h-4 border-2 border-navy border-t-transparent rounded-full" /></span>
                      ) : (
                        <>Pay ₹{amount ? parseInt(amount).toLocaleString() : '0'} <CreditCard className="w-5 h-5" /></>
                      )}
                    </button>
                  </form>
                </div>
              </AnimatedSection>

              {/* Payment Info Sidebar */}
              <AnimatedSection direction="right" className="lg:col-span-2">
                <div className="space-y-4">
                  <div className="premium-card p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-success" />
                      <h3 className="font-semibold text-sm">Secure Payment</h3>
                    </div>
                    <p className="text-muted text-xs leading-relaxed">All transactions are encrypted and processed securely. Your payment information is never stored.</p>
                  </div>

                  <div className="premium-card p-6">
                    <h3 className="font-semibold text-sm mb-3">Fee Structure</h3>
                    <div className="space-y-3">
                      {[
                        { std: '8th Standard', fee: '₹8,000' },
                        { std: '9th Standard', fee: '₹10,000' },
                        { std: '10th Standard', fee: '₹12,000' },
                      ].map(f => (
                        <div key={f.std} className="flex items-center justify-between text-sm">
                          <span className="text-muted">{f.std}</span>
                          <span className="font-medium text-gold">{f.fee}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-muted text-xs mt-3">* Fees are per subject per year</p>
                  </div>

                  <div className="premium-card p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Lock className="w-5 h-5 text-accent-light" />
                      <h3 className="font-semibold text-sm">Installment Options</h3>
                    </div>
                    <p className="text-muted text-xs leading-relaxed">Fees can be paid in up to 3 installments. Contact the institute for custom payment plans.</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
