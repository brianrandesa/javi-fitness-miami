const stats = [
  {
    number: '500+',
    label: 'Clients Transformed',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    color: 'text-primary',
    glow: 'rgba(14, 165, 233, 0.3)',
  },
  {
    number: '8+',
    label: 'Years Experience',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    color: 'text-secondary',
    glow: 'rgba(249, 115, 22, 0.3)',
  },
  {
    number: '#1',
    label: "Miami's Top Rated Trainer",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ),
    color: 'text-gold',
    glow: 'rgba(245, 158, 11, 0.3)',
  },
  {
    number: '98%',
    label: 'Client Retention Rate',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
      </svg>
    ),
    color: 'text-accent',
    glow: 'rgba(239, 68, 68, 0.3)',
  },
]

const Stats = () => {
  return (
    <section className="relative py-12 lg:py-16 bg-dark overflow-hidden">
      {/* Top edge glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="reveal glass rounded-2xl p-6 lg:p-8 text-center card-hover group"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div
                className={`${stat.color} flex justify-center mb-3 opacity-80 group-hover:opacity-100 transition-opacity`}
              >
                {stat.icon}
              </div>
              <div
                className={`text-4xl lg:text-5xl xl:text-6xl font-heading mb-2 ${stat.color}`}
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
              >
                {stat.number}
              </div>
              <p className="text-white/60 text-xs sm:text-sm font-medium tracking-wide uppercase leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
