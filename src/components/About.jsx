const credentials = [
  {
    icon: '🎓',
    title: 'NASM Certified',
    desc: 'National Academy of Sports Medicine',
    color: 'border-primary/30',
    bg: 'bg-primary/10',
    textColor: 'text-primary',
  },
  {
    icon: '⏱️',
    title: '8+ Years Experience',
    desc: 'Transforming bodies since 2016',
    color: 'border-gold/30',
    bg: 'bg-gold/10',
    textColor: 'text-gold',
  },
  {
    icon: '🏛️',
    title: 'Private Studio',
    desc: 'Brickell, Miami FL',
    color: 'border-secondary/30',
    bg: 'bg-secondary/10',
    textColor: 'text-secondary',
  },
  {
    icon: '🔥',
    title: '500+ Transformations',
    desc: 'Proven, science-backed results',
    color: 'border-accent/30',
    bg: 'bg-accent/10',
    textColor: 'text-accent',
  },
]

const About = () => {
  return (
    <section id="about" className="relative py-20 lg:py-32 bg-gradient-to-b from-dark via-slate-950 to-dark overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-px h-40 bg-gradient-to-b from-primary/30 to-transparent"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-secondary"></div>
            <span className="text-secondary text-xs font-bold tracking-widest uppercase">The Trainer</span>
            <div className="h-px w-12 bg-secondary"></div>
          </div>
          <h2
            className="reveal text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white font-heading"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            MEET
            <span className="block gradient-text"> JAVI</span>
          </h2>
        </div>

        {/* Main content - two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left - Photo placeholder */}
          <div className="reveal-left order-2 lg:order-1">
            <div className="relative">
              {/* Main photo placeholder */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-dark border border-white/10 aspect-[3/4] max-w-md mx-auto lg:mx-0">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>

                {/* Gym silhouette illustration */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="relative">
                    {/* Person silhouette */}
                    <svg width="200" height="280" viewBox="0 0 200 280" fill="none" className="opacity-25">
                      {/* Head */}
                      <circle cx="100" cy="40" r="28" fill="white"/>
                      {/* Neck */}
                      <rect x="92" y="66" width="16" height="20" rx="4" fill="white"/>
                      {/* Torso */}
                      <path d="M55 86 L145 86 L158 200 L42 200 Z" fill="white" opacity="0.9"/>
                      {/* Left arm */}
                      <path d="M55 90 L15 160 L25 168 L68 100 Z" fill="white"/>
                      {/* Right arm */}
                      <path d="M145 90 L185 160 L175 168 L132 100 Z" fill="white"/>
                      {/* Left leg */}
                      <path d="M60 198 L50 275 L74 278 L88 198 Z" fill="white"/>
                      {/* Right leg */}
                      <path d="M140 198 L150 275 L126 278 L112 198 Z" fill="white"/>
                      {/* Dumbbell left */}
                      <rect x="0" y="152" width="20" height="8" rx="2" fill="#0EA5E9"/>
                      <rect x="4" y="144" width="12" height="24" rx="2" fill="#0EA5E9"/>
                      {/* Dumbbell right */}
                      <rect x="180" y="152" width="20" height="8" rx="2" fill="#F97316"/>
                      <rect x="184" y="144" width="12" height="24" rx="2" fill="#F97316"/>
                    </svg>
                  </div>

                  {/* Name overlay */}
                  <div className="absolute bottom-10 left-0 right-0 text-center">
                    <div
                      className="text-4xl text-white font-heading mb-1"
                      style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
                    >
                      JAVI
                    </div>
                    <div className="text-primary/80 text-xs font-bold tracking-widest uppercase">
                      Personal Trainer
                    </div>
                    <div className="text-white/40 text-xs tracking-wider">
                      Brickell, Miami FL
                    </div>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 glass rounded-full px-3 py-1.5 flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-white/70 text-xs font-semibold">Accepting Clients</span>
                </div>
              </div>

              {/* Floating stats cards */}
              <div className="absolute -right-4 top-1/4 glass rounded-2xl p-4 min-w-[130px]">
                <div className="text-3xl font-heading text-primary" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>500+</div>
                <div className="text-white/60 text-xs">Transformations</div>
              </div>
              <div className="absolute -left-4 bottom-1/4 glass rounded-2xl p-4 min-w-[130px]">
                <div className="text-3xl font-heading text-gold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>8+</div>
                <div className="text-white/60 text-xs">Years Training</div>
              </div>
            </div>
          </div>

          {/* Right - Text content */}
          <div className="reveal-right order-1 lg:order-2">
            <h3
              className="text-3xl lg:text-4xl text-white font-heading mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
            >
              THE TRAINER WHO{' '}
              <span className="gradient-text">ACTUALLY CARES</span>
            </h3>

            <div className="space-y-4 text-white/70 leading-relaxed text-base lg:text-lg mb-8">
              <p>
                I'm Javi — Miami's most dedicated personal trainer and the founder of JaviFitness. For over 8 years, I've been transforming bodies and changing lives across Miami. Whether you're looking to lose weight, build muscle, or perform at your peak, my science-backed approach delivers real, lasting results.
              </p>
              <p>
                I hold certifications from NASM and specialize in strength training, body composition, and athletic performance. I've built my own private training studio in Brickell — because my clients deserve a premium experience.
              </p>
              <p className="text-white font-semibold">
                Your transformation starts with a single decision. Let's make it count.
              </p>
            </div>

            {/* Quote */}
            <div className="glass rounded-2xl p-5 mb-8 border-l-4 border-primary">
              <p className="text-white/80 text-sm lg:text-base italic leading-relaxed">
                "I don't just train your body — I rewire your mindset. Every rep, every session, we're building the version of you that you've always wanted to be."
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">J</div>
                <span className="text-primary font-bold text-sm tracking-wider">— Javi, Head Trainer</span>
              </div>
            </div>

            {/* Credential badges */}
            <div className="grid grid-cols-2 gap-3">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className={`${cred.bg} border ${cred.color} rounded-2xl p-4 flex items-start gap-3 card-hover`}
                >
                  <span className="text-2xl">{cred.icon}</span>
                  <div>
                    <div className={`${cred.textColor} font-bold text-sm`}>{cred.title}</div>
                    <div className="text-white/50 text-xs mt-0.5 leading-tight">{cred.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href="#contact"
                className="btn-primary text-white font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full text-center"
              >
                Train With Javi
              </a>
              <a
                href="tel:+13055550190"
                className="btn-secondary font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full text-center flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.96 5.96l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                (305) 555-0190
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
