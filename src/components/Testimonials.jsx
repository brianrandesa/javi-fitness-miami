const testimonials = [
  {
    quote: "Javi completely changed my life. In 6 months I lost 35 pounds and gained confidence I never had. He's not just a trainer — he's a mentor.",
    name: 'Sarah K.',
    location: 'Brickell',
    initials: 'SK',
    gradient: 'from-primary to-blue-600',
    borderColor: 'border-primary/20',
    glowColor: 'rgba(14, 165, 233, 0.1)',
    result: '−35 lbs',
    resultColor: 'text-primary',
  },
  {
    quote: "Best investment I've ever made. Javi's knowledge, energy, and accountability is unmatched in Miami. My body has never looked or felt this good.",
    name: 'Marco T.',
    location: 'South Beach',
    initials: 'MT',
    gradient: 'from-gold to-orange-500',
    borderColor: 'border-gold/20',
    glowColor: 'rgba(245, 158, 11, 0.1)',
    result: '6 Months',
    resultColor: 'text-gold',
  },
  {
    quote: "I tried 3 trainers before Javi. None of them came close. He actually CARES about your progress and pushes you to your absolute limit.",
    name: 'Valentina R.',
    location: 'Coral Gables',
    initials: 'VR',
    gradient: 'from-secondary to-red-500',
    borderColor: 'border-secondary/20',
    glowColor: 'rgba(249, 115, 22, 0.1)',
    result: 'Total Transform',
    resultColor: 'text-secondary',
  },
  {
    quote: "As a busy executive, I needed someone who could maximize my limited time. Javi delivers results in 45-minute sessions that others take months to achieve.",
    name: 'Roberto M.',
    location: 'Downtown Miami',
    initials: 'RM',
    gradient: 'from-green-500 to-emerald-600',
    borderColor: 'border-green-500/20',
    glowColor: 'rgba(34, 197, 94, 0.1)',
    result: '45-Min Sessions',
    resultColor: 'text-green-400',
  },
]

const StarRating = () => (
  <div className="flex gap-1 mb-4">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="1">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ))}
  </div>
)

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-20 lg:py-32 bg-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="reveal inline-flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-gold"></div>
            <span className="text-gold text-xs font-bold tracking-widest uppercase">Client Stories</span>
            <div className="h-px w-12 bg-gold"></div>
          </div>
          <h2
            className="reveal text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white font-heading mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            WHAT MIAMI
            <span className="block gradient-text-gold">IS SAYING</span>
          </h2>
          <p className="reveal text-white/60 text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
            Don't take our word for it. Hear directly from the people whose lives Javi has transformed.
          </p>

          {/* Overall rating */}
          <div className="reveal flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => (
                <svg key={s} width="20" height="20" viewBox="0 0 24 24" fill="#F59E0B">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                </svg>
              ))}
            </div>
            <span className="text-white font-bold text-lg">5.0</span>
            <span className="text-white/40 text-sm">/ 500+ Reviews</span>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className={`reveal card-hover relative rounded-3xl border ${t.borderColor} p-7 lg:p-8 group overflow-hidden`}
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(12px)',
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 30%, ${t.glowColor}, transparent 60%)` }}
              ></div>

              {/* Quote mark */}
              <div
                className="absolute top-6 right-7 text-7xl font-serif leading-none pointer-events-none select-none"
                style={{ color: 'rgba(255,255,255,0.04)', fontFamily: 'Georgia, serif' }}
              >
                "
              </div>

              {/* Stars */}
              <StarRating />

              {/* Quote */}
              <p className="text-white/80 text-sm lg:text-base leading-relaxed mb-6 relative z-10">
                "{t.quote}"
              </p>

              {/* Result tag */}
              <div className={`inline-flex items-center gap-1.5 glass rounded-full px-3 py-1.5 mb-4`}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={t.resultColor.replace('text-', '')} strokeWidth="2.5" className={t.resultColor} style={{stroke: 'currentColor'}}>
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
                </svg>
                <span className={`${t.resultColor} text-xs font-bold tracking-wider`}>{t.result}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                      <circle cx="12" cy="9" r="2.5"/>
                    </svg>
                    {t.location}, Miami
                  </div>
                </div>
                {/* Verified badge */}
                <div className="ml-auto flex items-center gap-1 text-primary">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                  </svg>
                  <span className="text-primary text-xs font-semibold">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom social proof */}
        <div className="reveal text-center mt-14">
          <div className="glass inline-flex items-center gap-4 rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {['from-primary to-blue-600', 'from-gold to-orange-500', 'from-secondary to-red-500', 'from-green-500 to-emerald-600'].map((g, i) => (
                <div key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${g} border-2 border-dark flex items-center justify-center text-white text-xs font-bold`}>
                  {['S', 'M', 'V', 'R'][i]}
                </div>
              ))}
            </div>
            <span className="text-white/60 text-sm">
              Join <span className="text-white font-bold">500+</span> Miami clients who transformed their lives
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
