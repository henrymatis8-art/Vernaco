'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG image with opacity */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/ChatGPT Image May 16, 2026, 04_39_37 PM.png"
          alt="Background"
          fill
          className="object-cover"
          style={{ opacity: 0.20 }}
          priority
        />
        {/* Overlay gradient */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(16,71,78,0.9) 0%, rgba(49,117,132,0.7) 60%, rgba(16,71,78,0.95) 100%)' }}
        />
      </div>

      {/* Decorative elements */}
      <div
        className="absolute top-1/4 right-12 w-px h-48 opacity-30"
        style={{ background: 'linear-gradient(180deg, transparent, #c5a567, transparent)' }}
      />
      <div
        className="absolute bottom-1/4 left-12 w-48 h-px opacity-30"
        style={{ background: 'linear-gradient(90deg, transparent, #c5a567, transparent)' }}
      />

      {/* Golden ratio decorative circle */}
      <div
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ border: '1px solid #e1bd7b' }}
      />
      <div
        className="absolute -right-48 top-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-3 pointer-events-none"
        style={{ border: '1px solid #c5a567' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Small label */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, #c5a567, #e1bd7b)' }} />
              <span className="text-xs tracking-[0.3em] uppercase text-white/50 font-medium">
                Conseil · Stratégie · Innovation
              </span>
            </div>

            {/* Main title */}
            <h1 className="font-display leading-none mb-8">
              <span
                className="block text-5xl lg:text-7xl font-light mb-2"
                style={{ color: 'white', letterSpacing: '-0.02em' }}
              >
                Bâtissez
              </span>
              <span
                className="block text-5xl lg:text-7xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                }}
              >
                l'avenir.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-white/70 text-lg leading-relaxed max-w-xl font-light mb-10">
              Nous aidons les entreprises à améliorer leurs processus, automatiser leurs opérations et intégrer des technologies intelligentes afin de gagner en efficacité, réduire les coûts et accélérer leur croissance.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                  color: '#10474e',
                }}
              >
                <span>Nos Services</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 text-white/80 hover:text-white"
                style={{ border: '1px solid rgba(197,165,103,0.4)' }}
              >
                <span>Nous contacter</span>
              </Link>
            </div>
          </div>

          {/* Right — Logo display */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-100 h-100 animate-float">
              <Image
                src="/ChatGPT Image May 16, 2026, 04_39_37 PM.png"
                alt="Vernaco"
                fill
                className="object-contain"
              />
            </div>
            {/* Decorative rings */}
            <div
              className="absolute inset-0 m-auto w-96 h-96 rounded-full pointer-events-none"
              style={{ border: '1px solid rgba(197,165,103,0.15)' }}
            />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-[0.3em] uppercase text-white">Défiler</span>
          <div className="w-px h-8" style={{ background: 'linear-gradient(180deg, #c5a567, transparent)' }} />
        </div>
      </div>
    </section>
  );
}
