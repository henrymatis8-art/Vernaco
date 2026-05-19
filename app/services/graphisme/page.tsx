import PageHeader from '../../components/PageHeader';
import Image from 'next/image';
import Link from 'next/link';

export default function GraphismePage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
      <PageHeader
        label="Service — 02"
        title="Graphisme"
        subtitle="Design d'interface, identité visuelle et création graphique pour des expériences mémorables."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          <div>
            <div className="relative w-20 h-20 mb-10 opacity-90">
              <Image src="/Icon-Compas-AuditWEB.webp" alt="Design" fill className="object-contain" />
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-white mb-6 leading-snug">
              Le design <br />
              <span style={{ background: 'linear-gradient(135deg,#c5a567,#e1bd7b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                qui marque
              </span>
            </h2>
            <p className="text-white/65 text-base leading-relaxed font-light mb-6">
              Votre identité visuelle est la première impression que vous laissez. Nous créons des designs qui communiquent votre essence avec précision, élégance et impact durable.
            </p>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              De l'identité de marque à l'interface numérique, chaque élément visuel est conçu avec intention pour créer une cohérence totale à travers tous vos supports.
            </p>
          </div>
          <div className="space-y-6">
            {[
              { titre: 'Identité visuelle', desc: 'Logo, palette, typographie et système visuel complet pour votre marque.' },
              { titre: 'UI/UX Design', desc: 'Interfaces intuitives et expériences utilisateur soigneusement pensées.' },
              { titre: 'Design de marque', desc: 'Guidelines et système de design cohérent pour tous vos supports.' },
              { titre: 'Supports print & digital', desc: 'Affiches, brochures, présentations et assets numériques.' },
              { titre: 'Motion design', desc: 'Animations et visuels dynamiques pour vos communications digitales.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5"
                style={{ borderBottom: '1px solid rgba(197,165,103,0.1)', paddingBottom: '1.25rem' }}>
                <div className="flex-shrink-0 mt-1">
                  <div className="w-1 h-1 rounded-full mt-1.5" style={{ background: '#c5a567' }} />
                </div>
                <div>
                  <h4 className="text-white text-sm font-medium mb-1">{item.titre}</h4>
                  <p className="text-white/45 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{ border: '1px solid rgba(197,165,103,0.2)', background: 'rgba(197,165,103,0.04)' }}
        >
          <div>
            <h3 className="font-display text-2xl text-white mb-2">Créons votre identité visuelle</h3>
            <p className="text-white/50 text-sm">Parlons de votre vision et construisons quelque chose d'exceptionnel.</p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
            style={{ background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)', color: '#10474e' }}
          >
            Démarrer →
          </Link>
        </div>
      </section>
    </div>
  );
}
