import PageHeader from '../components/PageHeader';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    icon: '/Icon-plume-narrationWEB.webp',
    num: '01',
    label: 'Narration',
    titre: 'Narration et Conceptualisation',
    desc: 'Nous créons des récits visuels et stratégiques qui donnent vie à votre marque et captivent votre audience. Chaque histoire est construite autour de votre identité unique pour créer une connexion authentique.',
    points: ['Stratégie de contenu', 'Rédaction créative', 'Storytelling de marque', 'Scripts vidéo & audio', 'Architecture narrative'],
    href: '/services/narration',
    devTheme: false,
  },
  {
    icon: '/Icon-Compas-AuditWEB.webp',
    num: '02',
    label: 'Design',
    titre: 'Graphisme et Conception Visuelle',
    desc: "Design d'interface, identité visuelle et création graphique pour des expériences mémorables. Nous concevons des visuels qui captivent et communiquent avec précision.",
    points: ['Identité visuelle', 'UI/UX Design', 'Design de marque', 'Supports print & digital', 'Motion design'],
    href: '/services/graphisme',
    devTheme: false,
  },
  {
    icon: '/Icon-Balise-DevWEB.webp',
    num: '03',
    label: 'Développement',
    titre: 'Développement Web et Informatique',
    desc: 'Développement de sites web, applications et solutions informatiques sur mesure. Du prototype au produit fini, nous construisons des solutions robustes et évolutives.',
    points: ['Sites web Next.js / React', 'Applications sur mesure', 'Intégrations & APIs', 'Automatisation', 'Maintenance & support'],
    href: '/services/developpement',
    devTheme: true,
  },
];

export default function ServicesPage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
      <PageHeader
        label="Ce que nous offrons"
        title="Services"
        subtitle="Des solutions intégrées pensées pour transformer votre entreprise et accélérer votre croissance."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="space-y-0">
          {services.map((s, i) => (
            <div
              key={i}
              className="group grid lg:grid-cols-2 gap-0"
              style={{ borderBottom: '1px solid rgba(197,165,103,0.12)' }}
            >
              {/* Left info */}
              <div
                className={`py-16 px-10 lg:px-14 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                style={{
                  background: s.devTheme
                    ? 'linear-gradient(135deg, rgba(87,29,30,0.5) 0%, rgba(138,37,47,0.3) 100%)'
                    : 'rgba(197,165,103,0.03)',
                  borderRight: i % 2 === 0 ? '1px solid rgba(197,165,103,0.12)' : 'none',
                  borderLeft: i % 2 === 1 ? '1px solid rgba(197,165,103,0.12)' : 'none',
                }}
              >
                <div className="relative w-16 h-16 mb-8 opacity-90">
                  <Image src={s.icon} alt={s.label} fill className="object-contain" />
                </div>
                <span className="text-xs tracking-[0.4em] uppercase font-medium block mb-3"
                  style={{ color: s.devTheme ? '#e3a1a1' : '#c5a567' }}>
                  {s.num} — {s.label}
                </span>
                <h2 className="font-display text-2xl lg:text-4xl font-medium text-white mb-5 leading-snug">
                  {s.titre}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed font-light mb-8">
                  {s.desc}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-3 text-sm tracking-widest uppercase font-medium transition-all duration-300 hover:gap-5"
                  style={{ color: s.devTheme ? '#e3a1a1' : '#c5a567' }}
                >
                  Explorer ce service →
                </Link>
              </div>

              {/* Right points */}
              <div className={`py-16 px-10 lg:px-14 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="text-xs tracking-[0.4em] uppercase text-white/30 mb-8">Ce que ça inclut</h3>
                <ul className="space-y-4">
                  {s.points.map((p, j) => (
                    <li key={j} className="flex items-center gap-4 text-white/65 text-sm">
                      <span className="flex-shrink-0 w-4 h-px" style={{ background: s.devTheme ? '#c56869' : '#c5a567' }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
