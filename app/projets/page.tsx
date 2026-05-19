import PageHeader from '../components/PageHeader';
import Image from 'next/image';

const projets = [
  {
    statut: 'En développement',
    nom: 'Ficto',
    type: 'Application Mobile',
    desc: 'Plateforme narrative immersive combinant divertissement, éducation, tourisme et santé pour le marché québécois et canadien.',
    annee: '2025',
    image: '/BANNER-FICTO-VERNACO__1_.jpg',
    statusColor: '#e1bd7b',
  },
  {
    statut: 'Complété',
    nom: 'Vernaco.ca',
    type: 'Site Web Corporatif',
    desc: 'Refonte complète de la plateforme web de Vernaco — identité visuelle, narration de marque et développement Next.js.',
    annee: '2024',
    image: null,
    statusColor: '#c5a567',
  },
  {
    statut: 'En cours',
    nom: 'Système d\'automatisation',
    type: 'Outil interne',
    desc: 'Développement d\'un système d\'automatisation des flux de travail client pour améliorer l\'efficacité opérationnelle.',
    annee: '2025',
    image: null,
    statusColor: '#e3a1a1',
  },
];

export default function ProjetsPage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
      <PageHeader
        label="Ce que nous construisons"
        title="Projets"
        subtitle="Un aperçu de nos initiatives, produits en développement et réalisations internes."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: 'rgba(197,165,103,0.12)' }}>
          {projets.map((p, i) => (
            <div
              key={i}
              className="group p-10 transition-all duration-500 hover:bg-white/2"
              style={{ background: 'linear-gradient(135deg, rgba(16,71,78,0.95) 0%, rgba(49,117,132,0.3) 100%)' }}
            >
              {/* Status */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: p.statusColor }} />
                <span className="text-xs tracking-widest uppercase font-medium" style={{ color: p.statusColor }}>
                  {p.statut}
                </span>
              </div>

              {/* Image if available */}
              {p.image && (
                <div className="relative w-full h-40 mb-6 overflow-hidden opacity-70 group-hover:opacity-90 transition-opacity">
                  <Image src={p.image} alt={p.nom} fill className="object-cover object-center" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(16,71,78,0.9) 100%)' }} />
                </div>
              )}

              <span className="text-xs tracking-[0.3em] uppercase text-white/30 block mb-2">{p.type} — {p.annee}</span>
              <h3 className="font-display text-2xl font-medium text-white mb-4">{p.nom}</h3>

              <div
                className="h-px w-10 mb-5 transition-all duration-500 group-hover:w-16"
                style={{ background: 'linear-gradient(90deg, #c5a567, #e1bd7b)' }}
              />

              <p className="text-white/55 text-sm leading-relaxed font-light">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
