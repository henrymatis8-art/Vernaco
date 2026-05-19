interface PageHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  devTheme?: boolean;
}

export default function PageHeader({ label, title, subtitle, devTheme }: PageHeaderProps) {
  return (
    <section
      className="relative pt-40 pb-24 overflow-hidden"
      style={{
        background: devTheme
          ? 'linear-gradient(135deg, #2a0d0e 0%, #571d1e 50%, #10474e 100%)'
          : 'linear-gradient(135deg, #10474e 0%, #317584 100%)',
      }}
    >
      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(197,165,103,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(197,165,103,0.3) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex items-start gap-6 mb-6">
          <div className="flex flex-col items-center gap-2 pt-2">
            <div className="w-px h-12" style={{ background: 'linear-gradient(180deg, transparent, #c5a567)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#c5a567' }} />
          </div>
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-4">{label}</span>
            <h1
              className="font-display text-5xl lg:text-8xl font-light leading-none"
              style={{
                background: devTheme
                  ? 'linear-gradient(135deg, #c56869 0%, #e3a1a1 100%)'
                  : 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {title}
            </h1>
          </div>
        </div>
        {subtitle && (
          <p className="text-white/55 text-lg leading-relaxed font-light max-w-2xl ml-14">
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom gold line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #c5a567, #e1bd7b, #c5a567, transparent)' }}
      />
    </section>
  );
}
