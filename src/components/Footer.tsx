'use client';

import Link from 'next/link';
import { GraduationCap, MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-auto">
      <div className="section-divider" />
      <div className="relative bg-navy-light/50 pt-20 pb-8">
        {/* Decorative orb */}
        <div className="orb w-96 h-96 bg-accent -top-48 left-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <p className="font-bold text-lg gradient-text">Pandhare Classes</p>
                  <p className="text-[10px] text-muted tracking-widest uppercase">Since 1990</p>
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed mb-6">
                Shaping futures through excellence in Science and Mathematics education for over 35 years in Yeola.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-5 text-sm tracking-wider uppercase">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { href: '/about', label: 'About Us' },
                  { href: '/courses', label: 'Our Courses' },
                  { href: '/calendar', label: 'Academic Calendar' },
                  { href: '/register', label: 'Register Now' },
                  { href: '/login', label: 'Student Login' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted hover:text-gold text-sm transition-colors flex items-center gap-2 group">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standards */}
            <div>
              <h3 className="font-semibold text-foreground mb-5 text-sm tracking-wider uppercase">Our Standards</h3>
              <ul className="space-y-3">
                {['8th Standard — Foundation', '9th Standard — Intermediate', '10th Standard — Board Prep'].map((s) => (
                  <li key={s} className="text-muted text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-xl glass-gold">
                <p className="text-gold text-xs font-medium">Subjects Offered</p>
                <p className="text-foreground text-sm mt-1">Science & Mathematics</p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-foreground mb-5 text-sm tracking-wider uppercase">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span className="text-muted text-sm">Ganpati Mandir Hall, Lonar Galli, 423401 Yeola</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-muted text-sm">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-muted text-sm">info@pandhareclasses.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-muted text-sm">Mon-Sat: 7:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="section-divider mb-6" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted text-xs">© 2025 Pandhare Classes. All rights reserved.</p>
            <p className="text-muted text-xs">Crafted with dedication for 35 years of educational excellence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
