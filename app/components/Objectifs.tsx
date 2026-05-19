import Image from 'next/image';

const objectifs = [
  {
    num: '01',
    titre: 'Augmentation de la productivité',
    desc: 'Optimiser vos flux de travail pour maximiser l\'efficacité de votre équipe et réduire les tâches répétitives.',
  },
  {
    num: '02',
    titre: 'Réduction des coûts opérationnels',
    desc: 'Identifier et éliminer les inefficacités pour diminuer les dépenses et améliorer la rentabilité.',
  },
  {
    num: '03',
    titre: 'Innovation technologique',
    desc: 'Intégrer les dernières technologies pour rester compétitif et offrir une expérience client supérieure.',
  },
  {
    num: '04',
    titre: 'Automatisation intelligente',
    desc: 'Déployer des solutions d\'automatisation avancées pour libérer du temps et des ressources précieuses.',
  },
];

export default function Objectifs() {
  return (
    <section
      className="py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f3d44 0%, #10474e 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-4">Ce que nos clients recherchent</span>
            <h2
              className="font-display text-4xl lg:text-6xl font-light leading-none"
              style={{
                background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Objectifs<br />de nos clients
            </h2>
          </div>
          <div className="flex lg:justify-end">
            <div className="relative w-24 h-24 opacity-60">
              <Image
                src="/Icon-cible-objectifWEB.webp"
                alt="Objectifs"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: 'rgba(197,165,103,0.15)' }}>
          {objectifs.map((obj, i) => (
            <div
              key={i}
              className="group p-10 lg:p-14 relative overflow-hidden transition-all duration-500 hover:bg-white/3"
              style={{ background: 'linear-gradient(135deg, rgba(16,71,78,0.95) 0%, rgba(49,117,132,0.4) 100%)' }}
            >
              {/* Giant number bg */}
              <span
                className="absolute top-4 right-6 font-display font-bold leading-none select-none pointer-events-none opacity-8 text-8xl transition-all duration-500 group-hover:opacity-15"
                style={{ color: '#c5a567', fontSize: '8rem' }}
              >
                {obj.num}
              </span>

              {/* Content */}
              <div className="relative z-10">
                <span
                  className="text-xs tracking-[0.4em] uppercase font-medium block mb-5"
                  style={{ color: '#c5a567' }}
                >
                  {obj.num}
                </span>
                <h3 className="font-display text-xl lg:text-2xl font-medium text-white mb-4 leading-snug">
                  {obj.titre}
                </h3>
                <div
                  className="h-px w-12 mb-5 transition-all duration-500 group-hover:w-24"
                  style={{ background: 'linear-gradient(90deg, #c5a567, #e1bd7b)' }}
                />
                <p className="text-white/55 text-sm leading-relaxed font-light">
                  {obj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
