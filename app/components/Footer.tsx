import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a2e33 0%, #10474e 100%)' }}
    >
      {/* Gold top border */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #c5a567, #e1bd7b, #c5a567, transparent)' }} />

      {/* Decorative fibonacci element */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='none' stroke='%23c5a567' stroke-width='1'/%3E%3Crect x='247' width='153' height='247' fill='none' stroke='%23c5a567' stroke-width='1'/%3E%3Crect x='247' y='247' width='94' height='94' fill='none' stroke='%23c5a567' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="relative w-40 h-16 mb-4">
              <Image src="/LOGO-Vernaco-OrWEB.webp" alt="Vernaco" fill className="object-contain" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              Construire fort. Innover intelligemment.
            </p>
            <div
              className="mt-4 h-px"
              style={{ background: 'linear-gradient(90deg, #c5a567, transparent)' }}
            />
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 font-medium"
              style={{ color: '#c5a567' }}>Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'Services', href: '/services' },
                { label: 'Études de cas', href: '/etudes-de-cas' },
                { label: 'Projets', href: '/projets' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/60 hover:text-white text-sm transition-colors duration-300 tracking-wide">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 font-medium"
              style={{ color: '#c5a567' }}>Services</h4>
            <ul className="space-y-3">
              {[
                { label: 'Narration & Conceptualisation', href: '/services/narration' },
                { label: 'Graphisme & Conception', href: '/services/graphisme' },
                { label: 'Développement Web', href: '/services/developpement' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/60 hover:text-white text-sm transition-colors duration-300 tracking-wide">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 font-medium"
              style={{ color: '#c5a567' }}>Contactez-nous</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <div className="w-4 h-4 relative flex-shrink-0">
                  <Image src="/Icon-Enveloppe-ContactWEB.webp" alt="Email" fill className="object-contain" />
                </div>
                <a href="mailto:info@vernaco.ca" className="hover:text-white transition-colors">
                  info@vernaco.ca
                </a>
              </li>
              <li className="text-white/60 text-sm">
                <a href="tel:+15141234567" className="hover:text-white transition-colors">
                  +1 (514) 123-4567
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              {['LinkedIn', 'Instagram', 'Facebook'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors duration-300"
                >
                  {s.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(197,165,103,0.15)' }}
        >
          <p className="text-white/30 text-xs tracking-widest">
            © {new Date().getFullYear()} Vernaco. Tous droits réservés.
          </p>
          <p className="text-white/20 text-xs tracking-widest">
            Construire fort.
          </p>
        </div>
      </div>
    </footer>
  );
}
