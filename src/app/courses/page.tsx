'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';
import { BookOpen, ArrowRight, Atom, Calculator, FlaskConical, Brain, Target, Clock } from 'lucide-react';

const standards = [
  {
    std: '8th',
    title: '8th Standard',
    tag: 'Foundation',
    tagColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    accent: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
    glow: 'hover:shadow-emerald-500/10',
    fee: '₹8,000',
    desc: 'Building rock-solid fundamentals in Science and Mathematics that form the base for advanced learning.',
    topics: {
      science: ['Physics Basics', 'Chemistry Fundamentals', 'Biology Essentials', 'Scientific Method', 'Lab Practicals'],
      math: ['Algebra Introduction', 'Geometry Foundations', 'Number Systems', 'Statistics Basics', 'Problem Solving'],
    },
  },
  {
    std: '9th',
    title: '9th Standard',
    tag: 'Intermediate',
    tagColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    accent: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/20 hover:border-blue-500/40',
    glow: 'hover:shadow-blue-500/10',
    fee: '₹10,000',
    desc: 'Deepening conceptual understanding and analytical skills to prepare for board-level complexity.',
    topics: {
      science: ['Motion & Force', 'Atomic Structure', 'Living Organisms', 'Energy & Work', 'Environmental Science'],
      math: ['Polynomials', 'Coordinate Geometry', 'Trigonometry Intro', 'Surface Area & Volume', 'Probability'],
    },
  },
  {
    std: '10th',
    title: '10th Standard',
    tag: 'Board Prep',
    tagColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    accent: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/20 hover:border-purple-500/40',
    glow: 'hover:shadow-purple-500/10',
    fee: '₹12,000',
    desc: 'Intensive SSC board exam preparation with comprehensive syllabus coverage and extensive practice.',
    topics: {
      science: ['Electricity & Magnetism', 'Chemical Reactions', 'Genetics & Evolution', 'Light & Optics', 'Carbon Compounds'],
      math: ['Real Numbers', 'Quadratic Equations', 'Circles & Constructions', 'Trigonometry Advanced', 'Statistics & Probability'],
    },
  },
];

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">
        <section className="py-20 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-accent -right-40 top-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Our Programs</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Courses Designed for <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-muted text-lg">Comprehensive Science and Mathematics coaching for 8th, 9th, and 10th standard students.</p>
            </AnimatedSection>
          </div>
        </section>

        <div className="section-divider max-w-4xl mx-auto" />

        {/* Course Cards */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {standards.map((course, i) => (
                <AnimatedSection key={course.std} delay={i * 0.1}>
                  <div className={`rounded-2xl border ${course.border} bg-gradient-to-br ${course.accent} p-8 md:p-10 transition-all duration-500 ${course.glow} hover:shadow-2xl`}>
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${course.tagColor}`}>
                            {course.tag}
                          </span>
                          <span className="text-muted text-sm">Academic Year 2025-26</span>
                        </div>
                        <h2 className="text-3xl font-bold mb-3">{course.title}</h2>
                        <p className="text-muted leading-relaxed mb-6">{course.desc}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <FlaskConical className="w-5 h-5 text-gold" />
                              <h4 className="font-semibold text-sm">Science Topics</h4>
                            </div>
                            <ul className="space-y-2">
                              {course.topics.science.map((topic) => (
                                <li key={topic} className="text-muted text-sm flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                                  {topic}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <Calculator className="w-5 h-5 text-gold" />
                              <h4 className="font-semibold text-sm">Mathematics Topics</h4>
                            </div>
                            <ul className="space-y-2">
                              {course.topics.math.map((topic) => (
                                <li key={topic} className="text-muted text-sm flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-accent-light/50" />
                                  {topic}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <Clock className="w-4 h-4 text-gold/60" />
                            12 months duration
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <Target className="w-4 h-4 text-gold/60" />
                            Board exam focused
                          </div>
                        </div>
                      </div>

                      <div className="md:w-64 shrink-0">
                        <div className="premium-card p-6 text-center sticky top-32">
                          <p className="text-muted text-sm mb-2">Annual Fees</p>
                          <p className="text-3xl font-bold gradient-text mb-1">{course.fee}</p>
                          <p className="text-muted text-xs mb-6">per subject / year</p>
                          <Link href="/register" className="btn-glow w-full flex items-center justify-center gap-2 text-sm">
                            Enroll Now <ArrowRight className="w-4 h-4" />
                          </Link>
                          <p className="text-muted text-xs mt-3">Installment options available</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
