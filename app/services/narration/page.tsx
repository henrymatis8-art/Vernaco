import PageHeader from '../../components/PageHeader';
import Image from 'next/image';
import Link from 'next/link';

export default function NarrationPage() {
  return (
    <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
      <PageHeader
        label="Service — 01"
        title="Narration"
        subtitle="Des récits visuels et stratégiques qui donnent vie à votre marque et captivent votre audience."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          <div>
            <div className="relative w-20 h-20 mb-10 opacity-90">
              <Image src="/Icon-plume-narrationWEB.webp" alt="Narration" fill className="object-contain" />
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light text-white mb-6 leading-snug">
              Le pouvoir <br />
              <span style={{ background: 'linear-gradient(135deg,#c5a567,#e1bd7b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                du récit
              </span>
            </h2>
            <p className="text-white/65 text-base leading-relaxed font-light mb-6">
              Dans un monde saturé de messages, une narration authentique et stratégique est votre avantage compétitif le plus puissant. Nous construisons des récits qui résonnent, qui restent et qui convertissent.
            </p>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              De la stratégie de contenu à la production de scripts audio et vidéo, notre équipe transforme votre vision en une histoire cohérente et engageante à travers tous vos canaux de communication.
            </p>
          </div>
          <div className="space-y-6">
            {[
              { titre: 'Stratégie de contenu', desc: 'Planification et architecture narrative alignée à vos objectifs d\'affaires.' },
              { titre: 'Rédaction créative', desc: 'Textes persuasifs, articles, billets de blogue et contenus web optimisés.' },
              { titre: 'Storytelling de marque', desc: 'Construction de votre univers narratif unique et mémorable.' },
              { titre: 'Scripts vidéo & audio', desc: 'Scénarisation pour vos productions multimédias et podcasts.' },
              { titre: 'Architecture narrative', desc: 'Structure et cohérence de vos messages à travers tous les points de contact.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 group"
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
            <h3 className="font-display text-2xl text-white mb-2">Prêt à raconter votre histoire ?</h3>
            <p className="text-white/50 text-sm">Contactez-nous pour discuter de votre projet narratif.</p>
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
