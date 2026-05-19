import PageHeader from '../../components/PageHeader';
import Image from 'next/image';
import Link from 'next/link';

export default function DeveloppementPage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #1a0809 0%, #3a0d0e 50%, #10474e 100%)' }}>
      <PageHeader
        label="Service — 03"
        title="Développement"
        subtitle="Sites web, applications et solutions informatiques sur mesure pour propulser votre entreprise."
        devTheme={true}
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          <div>
            <div className="relative w-20 h-20 mb-10 opacity-90">
              <Image src="/Icon-Balise-DevWEB.webp" alt="Développement" fill className="object-contain" />
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-white mb-6 leading-snug">
              Du code <br />
              <span style={{ background: 'linear-gradient(135deg,#c56869,#e3a1a1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                qui performe
              </span>
            </h2>
            <p className="text-white/65 text-base leading-relaxed font-light mb-6">
              Nous développons des solutions numériques robustes, évolutives et performantes. Du simple site vitrine à l'application complexe, chaque ligne de code est écrite avec précision et intention.
            </p>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              Notre stack technologique moderne — Next.js, React, Node.js — garantit des performances optimales, une sécurité renforcée et une expérience utilisateur fluide.
            </p>
          </div>
          <div className="space-y-6">
            {[
              { titre: 'Sites web Next.js / React', desc: 'Applications web modernes, rapides et optimisées pour les moteurs de recherche.' },
              { titre: 'Applications sur mesure', desc: 'Solutions métier personnalisées adaptées à vos processus spécifiques.' },
              { titre: 'Intégrations & APIs', desc: 'Connexion de vos outils et automatisation de vos flux de données.' },
              { titre: 'Automatisation', desc: 'Scripts et pipelines pour éliminer les tâches manuelles répétitives.' },
              { titre: 'Maintenance & support', desc: 'Suivi, mises à jour et support technique continu pour vos solutions.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5"
                style={{ borderBottom: '1px solid rgba(197,104,105,0.15)', paddingBottom: '1.25rem' }}>
                <div className="flex-shrink-0 mt-1">
                  <div className="w-1 h-1 rounded-full mt-1.5" style={{ background: '#c56869' }} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-medium mb-1">{item.titre}</h4>
                  <p className="text-white/45 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-16">
          <h3 className="text-xs tracking-[0.4em] uppercase text-white/30 mb-8">Technologies utilisées</h3>
          <div className="flex flex-wrap gap-3">
            {['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Vercel', 'Git', 'Shopify', 'REST APIs'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-xs tracking-widest uppercase font-medium"
                style={{ border: '1px solid rgba(197,104,105,0.3)', color: '#e3a1a1', background: 'rgba(87,29,30,0.3)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{ border: '1px solid rgba(197,104,105,0.25)', background: 'rgba(87,29,30,0.3)' }}
        >
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Lançons votre projet</h3>
            <p className="text-white/50 text-sm">Discutons de vos besoins techniques et construisons ensemble.</p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
            style={{ background: 'linear-gradient(135deg, #c56869 0%, #e3a1a1 100%)', color: '#1a0809' }}
          >
            Démarrer →
          </Link>
        </div>
      </section>
    </div>
  );
}
