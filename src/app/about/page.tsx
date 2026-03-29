'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import { Award, BookOpen, Users, Heart, Target, MapPin, GraduationCap, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Hero */}
        <section className="py-20 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-gold -right-40 top-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="max-w-3xl">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">About Us</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Building <span className="gradient-text">Futures</span> Since 1990
              </h1>
              <p className="text-muted text-lg leading-relaxed">
                For 35 years, Pandhare Classes has been the most trusted name in coaching education in Yeola.
                Founded with a simple mission — to make quality Science and Mathematics education accessible to every student.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatedSection direction="left">
                <div className="premium-card p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-6">
                    <Target className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted leading-relaxed">
                    To provide exceptional coaching in Science and Mathematics that builds strong foundations, develops analytical thinking, and prepares students to excel in board examinations and beyond. We believe every student has the potential to succeed with the right guidance.
                  </p>
                </div>
              </AnimatedSection>
              <AnimatedSection direction="right">
                <div className="premium-card p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-6">
                    <Star className="w-7 h-7 text-accent-light" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted leading-relaxed">
                    To be the most impactful educational institution in the region, producing generations of confident, knowledgeable, and successful students. We envision a future where every child in Yeola has access to world-class coaching and mentorship.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-16">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Our Values</p>
              <h2 className="text-3xl md:text-4xl font-bold">What Defines <span className="gradient-text">Pandhare Classes</span></h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: GraduationCap, title: 'Excellence', desc: 'Pursuing the highest standards in teaching and student outcomes.' },
                { icon: Heart, title: 'Dedication', desc: 'Committed to every student\'s growth and success.' },
                { icon: Users, title: 'Community', desc: 'Building a family of learners, parents, and educators.' },
                { icon: BookOpen, title: 'Innovation', desc: 'Evolving our methods while preserving our core values.' },
              ].map((v, i) => (
                <AnimatedSection key={v.title} delay={i * 0.1}>
                  <div className="premium-card p-6 text-center h-full">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-gold/15 to-transparent flex items-center justify-center">
                      <v.icon className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                    <p className="text-muted text-sm">{v.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="premium-card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-gold" />
                    <p className="text-gold text-sm font-medium tracking-wider uppercase">Our Location</p>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Visit Pandhare Classes</h3>
                  <p className="text-muted leading-relaxed mb-4">
                    Ganpati Mandir Hall, Lonar Galli<br />423401 Yeola, Maharashtra
                  </p>
                  <p className="text-muted text-sm">
                    Conveniently located in the heart of Yeola, our institute has been a landmark for education for over 35 years.
                  </p>
                </div>
                <div className="w-full md:w-80 h-60 rounded-2xl bg-surface-light flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-gold/40 mx-auto mb-2" />
                    <p className="text-muted text-sm">Yeola, Maharashtra</p>
                  </div>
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
