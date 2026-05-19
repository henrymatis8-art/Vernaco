'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'linear-gradient(135deg, rgba(16,71,78,0.98) 0%, rgba(49,117,132,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(16,71,78,0.85) 0%, rgba(49,117,132,0.85) 100%)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(197,165,103,0.2)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12">
            <Image
              src="/LOGO-Vernaco-OrWEB.webp"
              alt="Vernaco"
              fill
              className="object-contain"
            />
          </div>
          <span
            className="text-xl font-display tracking-widest"
            style={{
              background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VERNACO
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Services', href: '/services' },
            { label: 'Études de cas', href: '/etudes-de-cas' },
            { label: 'Projets', href: '/projets' },
            { label: 'Contact', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium tracking-widest uppercase text-white/80 hover:text-white transition-colors duration-300 group"
            >
              {item.label}
              <span
                className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: 'linear-gradient(90deg, #c5a567, #e1bd7b)' }}
              />
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-sm font-medium tracking-widest uppercase px-6 py-2.5 transition-all duration-300 hover:opacity-80"
            style={{
              background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
              color: '#10474e',
              fontWeight: 600,
            }}
          >
            Démarrer
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px w-6 transition-all duration-300"
              style={{ background: 'linear-gradient(90deg, #c5a567, #e1bd7b)' }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ borderTop: '1px solid rgba(197,165,103,0.2)' }}
        >
          {[
            { label: 'Services', href: '/services' },
            { label: 'Études de cas', href: '/etudes-de-cas' },
            { label: 'Projets', href: '/projets' },
            { label: 'Contact', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase text-white/80 hover:text-white py-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
