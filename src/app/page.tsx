'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, BookOpen, Users, Trophy, Star, ArrowRight, Sparkles, ChevronRight, MapPin, Calendar, Megaphone, Award, Target, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';

// Animated counter hook
function useCounter(target: number, duration: number = 2000, inView: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, inView]);
  return count;
}

function StatCard({ icon: Icon, value, suffix, label, delay }: { icon: React.ElementType; value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const count = useCounter(value, 2000, inView);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
      className="premium-card p-6 text-center group">
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center group-hover:from-gold/30 group-hover:to-gold/10 transition-all">
        <Icon className="w-6 h-6 text-gold" />
      </div>
      <p className="text-3xl md:text-4xl font-bold gradient-text">{count}{suffix}</p>
      <p className="text-muted text-sm mt-2">{label}</p>
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const courses = [
    { std: '8th', color: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/20 hover:border-emerald-500/40', tag: 'Foundation', desc: 'Building strong fundamentals in Science and Mathematics with engaging methods.' },
    { std: '9th', color: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/20 hover:border-blue-500/40', tag: 'Intermediate', desc: 'Deepening concepts and developing analytical thinking for advanced topics.' },
    { std: '10th', color: 'from-purple-500/20 to-purple-500/5', border: 'border-purple-500/20 hover:border-purple-500/40', tag: 'Board Prep', desc: 'Intensive SSC board preparation with proven methodology and practice.' },
  ];

  const testimonials = [
    { name: 'Priya Patil', std: '10th Batch 2024', text: 'Pandhare Classes transformed my understanding of Science. I scored 96% in SSC boards!', rating: 5 },
    { name: 'Rahul Sharma', std: '10th Batch 2023', text: 'The personal attention and teaching methodology here is unmatched. Best coaching in Yeola.', rating: 5 },
    { name: 'Sneha Jadhav', std: '9th Batch 2024', text: 'Mathematics became fun and easy. The teachers make complex concepts simple to understand.', rating: 5 },
  ];

  const whyUs = [
    { icon: Award, title: '35 Years Legacy', desc: 'Three and a half decades of proven excellence in education.' },
    { icon: Users, title: 'Personal Attention', desc: 'Small batch sizes ensure every student gets focused guidance.' },
    { icon: Target, title: 'Result Oriented', desc: '95% of board students consistently score above 80%.' },
    { icon: BookOpen, title: 'Expert Faculty', desc: 'Experienced teachers with deep subject expertise.' },
    { icon: TrendingUp, title: 'Progressive Methods', desc: 'Modern teaching techniques with regular assessments.' },
    { icon: CheckCircle, title: 'Proven Track Record', desc: 'Thousands of successful students over 35 years.' },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ══════════ HERO SECTION ══════════ */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          {/* Background orbs */}
          <div className="orb w-[600px] h-[600px] bg-gold top-0 -right-40" />
          <div className="orb w-[500px] h-[500px] bg-accent bottom-0 -left-40" />
          <div className="orb w-[300px] h-[300px] bg-purple-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />

          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
            <div className="max-w-4xl">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8">
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-gold text-sm font-medium">Admissions Open for 2025-26</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
                <span className="text-foreground">35 Years of</span><br />
                <span className="gradient-text">Academic Excellence</span><br />
                <span className="text-foreground">in Yeola</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
                Pandhare Classes has been the cornerstone of academic success — transforming students through expert coaching in
                <span className="text-foreground font-medium"> Science </span>and
                <span className="text-foreground font-medium"> Mathematics </span>for standards 8th, 9th, and 10th.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-wrap gap-4">
                <Link href="/register" className="btn-glow flex items-center gap-2 text-base">
                  Start Your Journey <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/courses" className="btn-outline flex items-center gap-2 text-base">
                  Explore Courses <ChevronRight className="w-5 h-5" />
                </Link>
              </motion.div>

              {/* Floating trust badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
                className="flex flex-wrap items-center gap-6 mt-16">
                {[
                  { icon: MapPin, text: 'Yeola, Maharashtra' },
                  { icon: Calendar, text: 'Since 1990' },
                  { icon: Star, text: '5000+ Alumni' },
                ].map((badge) => (
                  <div key={badge.text} className="flex items-center gap-2 text-muted text-sm">
                    <badge.icon className="w-4 h-4 text-gold/60" />
                    {badge.text}
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gold/30 rounded-full flex items-start justify-center p-1.5">
              <div className="w-1.5 h-3 bg-gold/50 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        {/* ══════════ STATS SECTION ══════════ */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <StatCard icon={Clock} value={35} suffix="+" label="Years of Excellence" delay={0} />
              <StatCard icon={Users} value={5000} suffix="+" label="Students Trained" delay={0.1} />
              <StatCard icon={Trophy} value={95} suffix="%" label="Board Pass Rate" delay={0.2} />
              <StatCard icon={Star} value={12} suffix="" label="State Toppers" delay={0.3} />
            </div>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* ══════════ WHY CHOOSE US ══════════ */}
        <section className="py-24 relative overflow-hidden">
          <div className="orb w-[400px] h-[400px] bg-accent top-0 right-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center mb-16">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Why Pandhare Classes</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                The <span className="gradient-text">Trusted Choice</span> for Generations
              </h2>
              <p className="text-muted max-w-2xl mx-auto">For over three decades, parents and students have trusted us to deliver exceptional results through dedicated teaching and personal attention.</p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyUs.map((item, i) => (
                <AnimatedSection key={item.title} delay={i * 0.1}>
                  <div className="premium-card p-6 h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-transparent flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* ══════════ COURSES SECTION ══════════ */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-16">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Our Programs</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Standards We <span className="gradient-text">Excel In</span>
              </h2>
              <p className="text-muted max-w-2xl mx-auto">Comprehensive courses designed for each academic level with focused attention on board exam preparation.</p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {courses.map((course, i) => (
                <AnimatedSection key={course.std} delay={i * 0.15}>
                  <div className={`relative rounded-2xl border ${course.border} bg-gradient-to-br ${course.color} p-8 transition-all duration-500 group hover:shadow-2xl`}>
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70">
                      {course.tag}
                    </div>
                    <div className="mb-6">
                      <p className="text-5xl font-bold text-foreground mb-1">{course.std}</p>
                      <p className="text-sm text-muted uppercase tracking-wider">Standard</p>
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-6">{course.desc}</p>
                    <div className="space-y-2 mb-8">
                      {['Science', 'Mathematics'].map((subject) => (
                        <div key={subject} className="flex items-center gap-2 text-sm text-foreground/80">
                          <BookOpen className="w-4 h-4 text-gold/60" />
                          {subject}
                        </div>
                      ))}
                    </div>
                    <Link href="/courses" className="inline-flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* ══════════ LEGACY TIMELINE ══════════ */}
        <section className="py-24 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-gold -left-40 top-1/2 -translate-y-1/2" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center mb-16">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Our Journey</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                A <span className="gradient-text">Legacy</span> of Excellence
              </h2>
            </AnimatedSection>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/30 via-accent/30 to-gold/30" />

              {[
                { year: '1990', title: 'The Beginning', desc: 'Founded with a vision to provide quality Science and Math education in Yeola.' },
                { year: '2000', title: 'Growing Impact', desc: 'Reached 1000+ alumni milestone. First batch of state-level toppers produced.' },
                { year: '2010', title: 'Setting Standards', desc: 'Established as the most trusted coaching institute in the region with consistently high board results.' },
                { year: '2020', title: 'Modern Evolution', desc: 'Embraced modern teaching methods while maintaining the personal touch that defines us.' },
                { year: '2025', title: 'Digital Transformation', desc: 'Launching our digital platform to serve students better while celebrating 35 years of excellence.' },
              ].map((milestone, i) => (
                <AnimatedSection key={milestone.year} direction={i % 2 === 0 ? 'left' : 'right'} delay={i * 0.1}
                  className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="premium-card p-6">
                      <p className="text-gold font-bold text-2xl mb-2">{milestone.year}</p>
                      <h3 className="text-foreground font-semibold text-lg mb-2">{milestone.title}</h3>
                      <p className="text-muted text-sm">{milestone.desc}</p>
                    </div>
                  </div>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold shadow-lg shadow-gold/30 z-10" />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* ══════════ TESTIMONIALS ══════════ */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-16">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Student Voices</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                What Our <span className="gradient-text">Students Say</span>
              </h2>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <AnimatedSection key={t.name} delay={i * 0.15}>
                  <div className="premium-card p-8 h-full flex flex-col">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-foreground/90 text-sm leading-relaxed flex-1 mb-6">&ldquo;{t.text}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white font-bold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-foreground text-sm font-medium">{t.name}</p>
                        <p className="text-muted text-xs">{t.std}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* ══════════ CTA SECTION ══════════ */}
        <section className="py-24 relative overflow-hidden">
          <div className="orb w-[600px] h-[600px] bg-gold left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection>
              <div className="text-center glass-gold rounded-3xl p-12 md:p-16">
                <Sparkles className="w-10 h-10 text-gold mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to <span className="gradient-text">Transform</span> Your Future?
                </h2>
                <p className="text-muted text-lg mb-10 max-w-2xl mx-auto">
                  Join thousands of successful students who started their journey at Pandhare Classes. Admissions are now open for 2025-26.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/register" className="btn-glow flex items-center justify-center gap-2 text-base">
                    Enroll Now <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="/contact" className="btn-outline flex items-center justify-center gap-2 text-base">
                    Contact Us <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
