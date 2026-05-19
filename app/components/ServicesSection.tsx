import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    icon: '/Icon-plume-narrationWEB.webp',
    label: 'Narration',
    titre: 'Narration et Conceptualisation',
    desc: 'Nous créons des récits visuels et stratégiques qui donnent vie à votre marque et captivent votre audience.',
    href: '/services/narration',
    accent: '#c5a567',
  },
  {
    icon: '/Icon-Compas-AuditWEB.webp',
    label: 'Design',
    titre: 'Graphisme et Conception Visuelle',
    desc: "Design d'interface, identité visuelle et création graphique pour des expériences mémorables.",
    href: '/services/graphisme',
    accent: '#e1bd7b',
  },
  {
    icon: '/Icon-Balise-DevWEB.webp',
    label: 'Développement',
    titre: 'Développement Web et Informatique',
    desc: 'Développement de sites web, applications et solutions informatiques sur mesure pour votre entreprise.',
    href: '/services/developpement',
    accent: '#c5a567',
    devTheme: true,
  },
];

export default function ServicesSection() {
  return (
    <section
      className="py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-20 flex-wrap gap-6">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-4">Ce que nous faisons</span>
            <h2
              className="font-display text-4xl lg:text-6xl font-light leading-none"
              style={{
                background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Nos Services
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm tracking-widest uppercase text-white/50 hover:text-white transition-colors flex items-center gap-2"
          >
            Voir tout <span>→</span>
          </Link>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: 'rgba(197,165,103,0.15)' }}>
          {services.map((s, i) => (
            <Link
              key={i}
              href={s.href}
              className="group block relative overflow-hidden service-card"
              style={{
                background: s.devTheme
                  ? 'linear-gradient(135deg, rgba(87,29,30,0.85) 0%, rgba(138,37,47,0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(16,71,78,0.95) 0%, rgba(49,117,132,0.4) 100%)',
              }}
            >
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'rgba(197,165,103,0.05)' }}
              />

              <div className="p-10 lg:p-12 relative z-10 flex flex-col h-full min-h-80">
                {/* Icon */}
                <div className="relative w-16 h-16 mb-8 opacity-90">
                  <Image src={s.icon} alt={s.label} fill className="object-contain" />
                </div>

                {/* Label */}
                <span
                  className="text-xs tracking-[0.4em] uppercase font-medium block mb-4"
                  style={{ color: s.devTheme ? '#e3a1a1' : s.accent }}
                >
                  {s.label}
                </span>

                {/* Title */}
                <h3 className="font-display text-xl lg:text-2xl font-medium text-white mb-4 leading-snug">
                  {s.titre}
                </h3>

                {/* Line */}
                <div
                  className="h-px w-12 mb-5 transition-all duration-500 group-hover:w-20"
                  style={{ background: s.devTheme ? 'linear-gradient(90deg, #c56869, #e3a1a1)' : 'linear-gradient(90deg, #c5a567, #e1bd7b)' }}
                />

                {/* Desc */}
                <p className="text-white/55 text-sm leading-relaxed font-light flex-1">
                  {s.desc}
                </p>

                {/* CTA */}
                <div
                  className="mt-8 flex items-center gap-2 text-xs tracking-widest uppercase font-medium transition-all duration-300 group-hover:gap-4"
                  style={{ color: s.devTheme ? '#e3a1a1' : s.accent }}
                >
                  En savoir plus <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
