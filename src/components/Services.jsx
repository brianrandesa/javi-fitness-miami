const services = [
  {
    name: '1-on-1 Personal Training',
    price: '$150',
    per: 'per session',
    badge: 'Most Popular',
    badgeColor: 'bg-primary',
    accentColor: 'from-primary/20 to-primary/5',
    borderColor: 'border-primary/30',
    glowColor: 'rgba(14, 165, 233, 0.15)',
    icon: '💪',
    features: [
      'Fully customized workout programs',
      'Nutrition guidance & meal planning',
      'Weekly progress tracking & assessments',
      'Priority scheduling & flexible hours',
      'Direct WhatsApp support',
    ],
    cta: 'Book Session',
  },
  {
    name: 'Small Group Training',
    price: '$75',
    per: 'per session',
    badge: 'Best Value',
    badgeColor: 'bg-gold',
    accentColor: 'from-gold/20 to-gold/5',
    borderColor: 'border-gold/30',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    icon: '🔥',
    features: [
      'Groups of 2–4 people',
      'High-energy team atmosphere',
      'All fitness levels welcome',
      'Customized group programming',
      'Shared motivation & accountability',
    ],
    cta: 'Join a Group',
  },
  {
    name: 'Online Coaching',
    price: '$299',
    per: 'per month',
    badge: 'Train Anywhere',
    badgeColor: 'bg-secondary',
    accentColor: 'from-secondary/20 to-secondary/5',
    borderColor: 'border-secondary/30',
    glowColor: 'rgba(249, 115, 22, 0.15)',
    icon: '📱',
    features: [
      'Custom training program delivery',
      'Weekly check-ins via video call',
      'Macro & nutrition planning',
      '24/7 app access & progress tracking',
      'Monthly body composition analysis',
    ],
    cta: 'Start Online',
  },
]

const Services = () => {
  return (
    <section id="services" className="relative py-20 lg:py-32 bg-gradient-to-b from-dark via-slate-950 to-dark overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="reveal inline-flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-primary"></div>
            <span className="text-primary text-xs font-bold tracking-widest uppercase">Training Packages</span>
            <div className="h-px w-12 bg-primary"></div>
          </div>
          <h2
            className="reveal text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white font-heading mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            CHOOSE YOUR
            <span className="block gradient-text">TRANSFORMATION</span>
          </h2>
          <p className="reveal text-white/60 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Every program is designed to push you beyond limits and deliver measurable, lasting results. Pick the package that fits your goals.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.name}
              className={`reveal card-hover relative rounded-3xl border ${service.borderColor} overflow-hidden group`}
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))`,
                backdropFilter: 'blur(12px)',
                transitionDelay: `${index * 0.15}s`,
              }}
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${service.glowColor}, transparent 70%)` }}
              ></div>

              {/* Top gradient bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${service.accentColor.replace('/20', '').replace('/5', '/0')}`}
                style={{ background: service.badgeColor === 'bg-primary' ? 'linear-gradient(90deg, #0EA5E9, #38BDF8)' : service.badgeColor === 'bg-gold' ? 'linear-gradient(90deg, #F59E0B, #FCD34D)' : 'linear-gradient(90deg, #F97316, #FB923C)' }}
              ></div>

              <div className="p-8">
                {/* Badge */}
                <div className="flex justify-between items-start mb-6">
                  <span className={`${service.badgeColor} text-white text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full`}>
                    {service.badge}
                  </span>
                  <span className="text-3xl">{service.icon}</span>
                </div>

                {/* Name */}
                <h3
                  className="text-white text-2xl lg:text-3xl font-heading mb-2"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  {service.name}
                </h3>

                {/* Price */}
                <div className="flex items-end gap-2 mb-6">
                  <span
                    className="text-5xl lg:text-6xl font-heading gradient-text"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {service.price}
                  </span>
                  <span className="text-white/40 text-sm mb-2 font-medium">{service.per}</span>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/10 mb-6"></div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="mt-1 w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-white/70 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`block text-center font-bold text-sm tracking-widest uppercase px-6 py-3.5 rounded-full transition-all duration-300 ${
                    index === 0
                      ? 'btn-primary text-white'
                      : 'btn-secondary'
                  }`}
                >
                  {service.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="reveal text-center mt-12">
          <p className="text-white/40 text-sm">
            Not sure which package is right for you?{' '}
            <a href="#contact" className="text-primary hover:text-primary/80 font-semibold transition-colors">
              Book a free 15-minute consultation
            </a>{' '}
            and Javi will help you decide.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Services
