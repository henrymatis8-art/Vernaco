export default function Ticker() {
  const stats = [
    '✦  +150 Projets Livrés',
    '✦  98% Satisfaction Client',
    '✦  +10 Ans d\'Expertise',
    '✦  +50 Entreprises Transformées',
    '✦  3 Domaines d\'Excellence',
    '✦  Résultats Mesurables',
    '✦  Innovation Continue',
    '✦  Construire Fort.',
  ];

  const doubled = [...stats, ...stats];

  return (
    <div
      className="py-4 overflow-hidden relative"
      style={{ background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)' }}
    >
      <div className="ticker-inner">
        {doubled.map((stat, i) => (
          <span
            key={i}
            className="text-sm font-medium tracking-widest uppercase mx-8 whitespace-nowrap"
            style={{ color: '#10474e' }}
          >
            {stat}
          </span>
        ))}
      </div>
    </div>
  );
}
