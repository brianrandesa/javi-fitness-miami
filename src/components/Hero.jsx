const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(14,165,233,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      ></div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>

      {/* Decorative vertical lines */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block"></div>
      <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-secondary/30 to-transparent hidden lg:block"></div>

      {/* Miami skyline silhouette (CSS art) */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,80 L60,80 L60,40 L80,40 L80,20 L100,20 L100,40 L120,40 L120,60 L160,60 L160,10 L180,10 L180,0 L200,0 L200,10 L220,10 L220,60 L260,60 L260,45 L280,45 L280,30 L300,30 L300,45 L320,45 L320,60 L380,60 L380,20 L400,20 L400,5 L420,5 L420,20 L440,20 L440,60 L500,60 L500,40 L540,40 L540,15 L560,15 L560,40 L600,40 L600,60 L660,60 L660,25 L680,25 L680,5 L700,5 L700,25 L720,25 L720,60 L800,60 L800,35 L820,35 L820,15 L840,15 L840,35 L860,35 L860,60 L940,60 L940,40 L960,40 L960,20 L980,20 L980,0 L1000,0 L1000,20 L1020,20 L1020,40 L1060,40 L1060,60 L1140,60 L1140,30 L1160,30 L1160,10 L1180,10 L1180,30 L1200,30 L1200,60 L1280,60 L1280,45 L1300,45 L1300,60 L1440,60 L1440,120 L0,120 Z" fill="white"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 lg:py-40">

        {/* Pre-headline badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 animate-fade-in">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">Miami's #1 Rated Personal Trainer</span>
        </div>

        {/* Main headline */}
        <h1
          className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] font-heading leading-none mb-2"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
        >
          <span className="block text-white drop-shadow-2xl">TRANSFORM</span>
          <span className="block gradient-text" style={{ WebkitTextStroke: '0px' }}>YOUR BODY.</span>
        </h1>

        <h2
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading leading-none mb-8"
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
        >
          <span className="block text-white/90 drop-shadow-2xl">DOMINATE</span>
          <span
            className="block"
            style={{
              background: 'linear-gradient(135deg, #F97316, #EF4444)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            YOUR LIFE.
          </span>
        </h2>

        {/* Subheadline */}
        <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light tracking-wide">
          Miami's Premier Personal Trainer &nbsp;|&nbsp; 500+ Transformations &nbsp;|&nbsp;<br className="hidden sm:block" />
          Book Your <span className="text-primary font-semibold">Free Consultation</span> Today
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#contact"
            className="btn-primary text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full min-w-[220px] text-center"
          >
            Book Free Consult
          </a>
          <a
            href="#gallery"
            className="btn-secondary font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full min-w-[220px] text-center"
          >
            View Transformations
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
          {[
            { icon: '🏆', label: '500+ Transformations' },
            { icon: '⭐', label: '5-Star Rated' },
            { icon: '📍', label: 'Brickell, Miami' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-white/50">
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs font-semibold tracking-wider uppercase">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"></div>
      </div>
    </section>
  )
}

export default Hero
