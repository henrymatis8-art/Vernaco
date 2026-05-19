import PageHeader from '../components/PageHeader';
import Image from 'next/image';

const etudes = [
  {
    num: '01',
    client: 'Ficto',
    secteur: 'Application Mobile',
    titre: 'Plateforme narrative pour l\'éducation et le tourisme',
    desc: 'Développement d\'une application mobile innovante combinant narration audio, éducation interactive et découverte touristique pour le marché québécois.',
    tags: ['Narration', 'Développement', 'Design'],
    resultat: 'Lancement 2025',
    icon: '/Icon-plume-narrationWEB.webp',
    devTheme: false,
  },
  {
    num: '02',
    client: 'Client Confidentiel',
    secteur: 'Conseil en stratégie',
    titre: 'Optimisation des processus opérationnels',
    desc: 'Analyse et restructuration complète des flux de travail d\'une PME québécoise, résultant en une réduction significative des coûts opérationnels.',
    tags: ['Stratégie', 'Automatisation'],
    resultat: '-35% de coûts opérationnels',
    icon: '/Icon-astrolabe-strategieWEB.webp',
    devTheme: false,
  },
  {
    num: '03',
    client: 'Client Confidentiel',
    secteur: 'Commerce en ligne',
    titre: 'Refonte complète d\'une boutique e-commerce',
    desc: 'Conception et développement d\'une boutique Shopify sur mesure avec intégrations avancées, identité visuelle et stratégie de contenu.',
    tags: ['Développement', 'Design', 'Narration'],
    resultat: '+180% de conversions',
    icon: '/Icon-Balise-DevWEB.webp',
    devTheme: true,
  },
];

export default function EtudesDeCasPage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
      <PageHeader
        label="Notre travail"
        title="Études de cas"
        subtitle="Des projets concrets, des résultats mesurables. Découvrez comment nous avons transformé les ambitions de nos clients en réalités."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="space-y-1">
          {etudes.map((etude, i) => (
            <div
              key={i}
              className="group grid lg:grid-cols-12 gap-0 overflow-hidden transition-all duration-500 hover:bg-white/2"
              style={{ border: '1px solid rgba(197,165,103,0.12)', marginBottom: '2px' }}
            >
              {/* Number */}
              <div
                className="lg:col-span-1 flex items-center justify-center py-8 px-6"
                style={{ borderRight: '1px solid rgba(197,165,103,0.12)' }}
              >
                <span
                  className="font-display text-4xl font-light opacity-30"
                  style={{ color: '#c5a567' }}
                >
                  {etude.num}
                </span>
              </div>

              {/* Icon */}
              <div
                className="lg:col-span-1 flex items-center justify-center py-8 px-6"
                style={{ borderRight: '1px solid rgba(197,165,103,0.12)' }}
              >
                <div className="relative w-10 h-10 opacity-70">
                  <Image src={etude.icon} alt={etude.client} fill className="object-contain" />
                </div>
              </div>

              {/* Info */}
              <div className="lg:col-span-6 py-10 px-8">
                <span className="text-xs tracking-[0.3em] uppercase text-white/30 block mb-2">{etude.secteur}</span>
                <h3 className="font-display text-xl lg:text-2xl font-medium text-white mb-3 leading-snug">
                  {etude.titre}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed font-light max-w-lg">
                  {etude.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {etude.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs tracking-widest uppercase px-3 py-1"
                      style={{
                        border: '1px solid rgba(197,165,103,0.25)',
                        color: '#c5a567',
                        background: 'rgba(197,165,103,0.05)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Client & Result */}
              <div
                className="lg:col-span-4 py-10 px-8 flex flex-col justify-center"
                style={{ borderLeft: '1px solid rgba(197,165,103,0.12)' }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-white/30 block mb-1">Client</span>
                <p className="text-white font-medium mb-6">{etude.client}</p>
                <span className="text-xs tracking-[0.3em] uppercase text-white/30 block mb-1">Résultat</span>
                <p
                  className="text-sm font-semibold tracking-wide"
                  style={{ color: '#e1bd7b' }}
                >
                  {etude.resultat}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
