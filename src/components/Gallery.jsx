const transformations = [
  {
    name: 'Maria R.',
    result: 'Lost 42 lbs in 12 Weeks',
    category: 'Weight Loss',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-primary/40 to-primary/10',
    beforeIcon: '😔',
    afterIcon: '🌟',
    weeks: '12 Weeks',
    color: 'text-primary',
    borderColor: 'border-primary/20',
  },
  {
    name: 'Carlos M.',
    result: 'Gained 15 lbs Muscle in 6 Months',
    category: 'Muscle Gain',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-secondary/40 to-secondary/10',
    beforeIcon: '💤',
    afterIcon: '💪',
    weeks: '6 Months',
    color: 'text-secondary',
    borderColor: 'border-secondary/20',
  },
  {
    name: 'Sofia T.',
    result: '8-Week Shred Challenge Winner',
    category: 'Body Shred',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-gold/40 to-gold/10',
    beforeIcon: '🌱',
    afterIcon: '🏆',
    weeks: '8 Weeks',
    color: 'text-gold',
    borderColor: 'border-gold/20',
  },
  {
    name: 'Diego L.',
    result: 'Marathon Prep — PR by 18 Minutes',
    category: 'Athletic Performance',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-green-500/40 to-green-500/10',
    beforeIcon: '🚶',
    afterIcon: '🏃',
    weeks: '16 Weeks',
    color: 'text-green-400',
    borderColor: 'border-green-500/20',
  },
  {
    name: 'Ana V.',
    result: 'Post-Pregnancy Comeback in 16 Weeks',
    category: 'Body Recomposition',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-pink-500/40 to-pink-500/10',
    beforeIcon: '🌸',
    afterIcon: '✨',
    weeks: '16 Weeks',
    color: 'text-pink-400',
    borderColor: 'border-pink-500/20',
  },
  {
    name: 'Marcos B.',
    result: '50 lbs Down, Complete Lifestyle Change',
    category: 'Total Transformation',
    beforeGradient: 'from-slate-700 to-slate-900',
    afterGradient: 'from-accent/40 to-accent/10',
    beforeIcon: '😓',
    afterIcon: '🔥',
    weeks: '6 Months',
    color: 'text-accent',
    borderColor: 'border-accent/20',
  },
]

const Gallery = () => {
  return (
    <section id="gallery" className="relative py-20 lg:py-32 bg-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="reveal inline-flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-gold"></div>
            <span className="text-gold text-xs font-bold tracking-widest uppercase">Real Results</span>
            <div className="h-px w-12 bg-gold"></div>
          </div>
          <h2
            className="reveal text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white font-heading mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            REAL PEOPLE.
            <span className="block gradient-text-gold">REAL RESULTS.</span>
          </h2>
          <p className="reveal text-white/60 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            These aren't just numbers — they're lives changed. Every transformation story starts with one decision.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {transformations.map((item, index) => (
            <div
              key={item.name}
              className={`reveal card-hover rounded-3xl overflow-hidden border ${item.borderColor} group`}
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(8px)',
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              {/* Before/After Photos (gradient placeholders) */}
              <div className="grid grid-cols-2 h-52 sm:h-56">
                {/* Before */}
                <div className={`relative bg-gradient-to-br ${item.beforeGradient} flex flex-col items-center justify-center border-r border-white/5`}>
                  <div className="text-4xl mb-2 opacity-60">{item.beforeIcon}</div>
                  <span className="text-white/30 text-xs font-bold tracking-widest uppercase">Before</span>
                  {/* Silhouette hint */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                    <svg width="30" height="48" viewBox="0 0 30 48" fill="rgba(255,255,255,0.1)">
                      <circle cx="15" cy="8" r="7"/>
                      <path d="M5 48 C5 30 8 25 15 24 C22 25 25 30 25 48Z"/>
                      <path d="M3 20 L12 28 L9 20 L15 16 L21 20 L18 28 L27 20"/>
                    </svg>
                  </div>
                </div>

                {/* After */}
                <div className={`relative bg-gradient-to-br ${item.afterGradient} flex flex-col items-center justify-center`}>
                  <div className="text-4xl mb-2">{item.afterIcon}</div>
                  <span className={`${item.color} text-xs font-bold tracking-widest uppercase`}>After</span>
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                    <svg width="28" height="48" viewBox="0 0 30 48" fill="rgba(255,255,255,0.2)">
                      <circle cx="15" cy="8" r="6"/>
                      <path d="M7 48 C7 32 10 27 15 26 C20 27 23 32 23 48Z"/>
                      <path d="M5 22 L12 30 L10 22 L15 17 L20 22 L18 30 L25 22"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-white font-bold text-base">{item.name}</h3>
                    <span className={`${item.color} text-xs font-semibold tracking-wider uppercase`}>{item.category}</span>
                  </div>
                  <span className="glass text-white/50 text-xs font-bold px-2.5 py-1 rounded-full">{item.weeks}</span>
                </div>
                <p className="text-white/80 text-sm font-semibold leading-snug mt-2">{item.result}</p>

                {/* Progress bar decoration */}
                <div className="mt-3 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000`}
                    style={{
                      width: '85%',
                      background: item.color === 'text-primary' ? '#0EA5E9' :
                                  item.color === 'text-secondary' ? '#F97316' :
                                  item.color === 'text-gold' ? '#F59E0B' :
                                  item.color === 'text-green-400' ? '#4ade80' :
                                  item.color === 'text-pink-400' ? '#f472b6' : '#EF4444'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-14">
          <p className="text-white/50 text-sm mb-6">
            Ready to write your own transformation story?
          </p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-3 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full"
          >
            <span>Start Your Transformation</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery
