'use client';

export default function Vision() {
  const cards = [
    {
      number: '01',
      label: 'Mission',
      title: 'Notre Culture',
      body: "Chez Vernago, l'innovation, la collaboration et l'excellence opérationnelle guident chacune de nos décisions. Nous croyons qu'une culture axée sur la transparence et l'utilisation continue permet de bâtir des solutions durables et performantes pour nos partenaires. Notre engagement se repose sur une vision claire : créer de la valeur tout en favorisant un environnement dynamique, agile et orienté vers l'avenir.",
      accent: '#c5a567',
    },
    {
      number: '02',
      label: 'Vision',
      title: 'Notre Mission',
      body: "Notre mission est d'accompagner les organisations dans l'optimisation de leurs processus et l'intégration de technologies intelligentes. Nous visons à simplifier les opérations, améliorer l'efficacité interne et générer une croissance mesurable pour nos clients. À travers une approche stratégique et une compréhension approfondie des enjeux actuels, nous développons des solutions qui répondent aux besoins d'aujourd'hui tout en préparant ceux de demain.",
      accent: '#e1bd7b',
    },
    {
      number: '03',
      label: 'Réalisation',
      title: 'Nos Résultats',
      body: "Grâce à une méthodologie structurée et à une expertise multidisciplinaire, nous avons permis à de nombreuses entreprises de transformer leurs idées en résultats concrets et d'optimiser leurs performances. Nos interventions se traduisent par une meilleure efficacité opérationnelle, une réduction des coûts et une amélioration significative de l'expérience utilisateur.",
      accent: '#c5a567',
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(180deg, #10474e 0%, #0f3d44 100%)' }}>
      {/* Decorative vertical line */}
      <div
        className="absolute left-1/2 top-0 bottom-0 w-px opacity-10 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, #c5a567 20%, #c5a567 80%, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="flex items-start gap-8 mb-24">
          <div className="flex flex-col items-center gap-2 pt-2 flex-shrink-0">
            <div className="w-px h-16" style={{ background: 'linear-gradient(180deg, transparent, #c5a567)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#c5a567' }} />
          </div>
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-3">Qui sommes-nous</span>
            <h2 className="font-display text-4xl lg:text-6xl font-light leading-none"
              style={{
                background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
              Notre Vision
            </h2>
          </div>
        </div>

        {/* Cards — artistic layout */}
        <div className="space-y-0">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`group flex flex-col lg:flex-row gap-0 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Number block */}
              <div
                className="lg:w-1/3 flex flex-col justify-center items-center py-16 px-12 relative overflow-hidden"
                style={{
                  background: i % 2 === 0
                    ? 'rgba(197,165,103,0.03)'
                    : 'rgba(197,165,103,0.07)',
                  borderTop: '1px solid rgba(197,165,103,0.1)',
                }}
              >
                {/* Giant number */}
                <span
                  className="block font-display text-9xl font-bold leading-none select-none pointer-events-none absolute opacity-10"
                  style={{ color: '#c5a567', fontSize: '12rem' }}
                >
                  {card.number}
                </span>
                <div className="relative z-10 text-center">
                  <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-3">{card.label}</span>
                  <h3
                    className="font-display text-2xl lg:text-3xl font-medium"
                    style={{ color: card.accent }}
                  >
                    {card.title}
                  </h3>
                </div>
              </div>

              {/* Text block */}
              <div
                className="lg:w-2/3 py-16 px-12 lg:px-16 flex items-center"
                style={{
                  borderTop: '1px solid rgba(197,165,103,0.1)',
                  borderLeft: i % 2 === 0 ? '1px solid rgba(197,165,103,0.1)' : 'none',
                  borderRight: i % 2 === 1 ? '1px solid rgba(197,165,103,0.1)' : 'none',
                }}
              >
                <p className="text-white/65 text-base lg:text-lg leading-relaxed font-light max-w-2xl">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-24 flex items-center gap-6 justify-end">
          <span className="font-display text-3xl lg:text-5xl font-light text-white/20 italic">
            Construire fort.
          </span>
          <div className="h-px flex-1 max-w-xs" style={{ background: 'linear-gradient(90deg, #c5a567, transparent)' }} />
        </div>
      </div>
    </section>
  );
}
