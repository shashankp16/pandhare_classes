'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, ChevronDown } from 'lucide-react';
import { useAuthStore } from '@/lib/store';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, logout, hydrate } = useAuthStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-2xl shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg shadow-gold/20 group-hover:shadow-gold/40 transition-shadow">
              <GraduationCap className="w-5 h-5 text-navy" />
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-lg tracking-tight gradient-text">Pandhare Classes</p>
              <p className="text-[10px] text-muted -mt-0.5 tracking-widest uppercase">Est. 1990 · Yeola</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative group ${
                  pathname === link.href
                    ? 'text-gold'
                    : 'text-muted hover:text-foreground'
                }`}>
                {link.label}
                {pathname === link.href && (
                  <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link href={user.role === 'admin' || user.role === 'teacher' ? '/admin' : '/dashboard'}
                  className="text-sm text-muted hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <button onClick={logout} className="text-sm text-muted hover:text-danger transition-colors">
                  Logout
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-xs font-bold text-white">
                  {user.name?.charAt(0)}
                </div>
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm text-muted hover:text-foreground transition-colors px-4 py-2">
                  Sign In
                </Link>
                <Link href="/register" className="btn-glow text-sm !py-2 !px-5">
                  Enroll Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-muted hover:text-foreground transition-colors">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href ? 'text-gold bg-gold/5' : 'text-muted hover:text-foreground hover:bg-white/5'
                  }`}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/5 space-y-2">
                {user ? (
                  <>
                    <Link href={user.role === 'admin' ? '/admin' : '/dashboard'}
                      className="block px-4 py-3 rounded-lg text-sm text-gold font-medium">Dashboard</Link>
                    <button onClick={logout} className="block w-full text-left px-4 py-3 rounded-lg text-sm text-danger">Logout</button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block px-4 py-3 rounded-lg text-sm text-muted hover:text-foreground">Sign In</Link>
                    <Link href="/register" className="block btn-glow text-center text-sm !py-3">Enroll Now</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
