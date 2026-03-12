import { useState } from 'react'

const goals = [
  'Lose Weight & Burn Fat',
  'Build Muscle & Strength',
  'Athletic Performance',
  'Body Recomposition',
  'Post-Pregnancy Fitness',
  'Marathon / Endurance',
  'General Fitness & Health',
  'Other',
]

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.96 5.96l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '(305) 555-0190',
    href: 'tel:+13055550190',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'javi@javifitnessmiaami.com',
    href: 'mailto:javi@javifitnessmiaami.com',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    label: 'Location',
    value: 'Brickell, Miami FL',
    href: 'https://maps.google.com/?q=Brickell+Miami+FL',
    color: 'text-gold',
    bg: 'bg-gold/10',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    label: 'Hours',
    value: 'Mon–Fri 6am–8pm | Sat 7am–2pm',
    href: null,
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
]

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Dramatic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-slate-950 to-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="reveal inline-flex items-center gap-2 mb-4">
            <div className="h-px w-12 bg-accent"></div>
            <span className="text-accent text-xs font-bold tracking-widest uppercase">Get Started</span>
            <div className="h-px w-12 bg-accent"></div>
          </div>
          <h2
            className="reveal text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white font-heading mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            YOUR JOURNEY
            <span className="block gradient-text">STARTS TODAY</span>
          </h2>
          <p className="reveal text-white/60 text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
            Book your free 15-minute consultation. No commitment. Just a conversation about your goals and how Javi can help you crush them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Contact Info - Left Column */}
          <div className="reveal-left lg:col-span-2 space-y-5">
            <h3
              className="text-2xl lg:text-3xl text-white font-heading mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
            >
              REACH OUT
            </h3>

            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-center gap-4 glass rounded-2xl p-4 card-hover group"
              >
                <div className={`${info.bg} ${info.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {info.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-0.5">{info.label}</div>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`${info.color} font-semibold text-sm hover:underline truncate block`}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span className="text-white/70 font-semibold text-sm">{info.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/13055550190?text=Hi%20Javi!%20I%27m%20interested%20in%20training."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full bg-[#25D366] hover:bg-[#1ebe5c] text-white font-bold text-sm tracking-wider uppercase px-5 py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Message on WhatsApp
            </a>

            {/* Urgency note */}
            <div className="glass rounded-2xl p-4 border border-gold/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
                <span className="text-gold text-xs font-bold tracking-wider uppercase">Limited Spots Available</span>
              </div>
              <p className="text-white/50 text-xs leading-relaxed">
                Javi only takes on a limited number of 1-on-1 clients per month to ensure premium attention. Book early to secure your spot.
              </p>
            </div>
          </div>

          {/* Form - Right Column */}
          <div className="reveal-right lg:col-span-3">
            <div className="glass rounded-3xl p-8 lg:p-10 border border-white/10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3
                    className="text-3xl text-white font-heading mb-3"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    YOU'RE IN!
                  </h3>
                  <p className="text-white/60 text-base leading-relaxed mb-6">
                    Thanks for reaching out. Javi will contact you within 24 hours to schedule your free consultation.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-primary text-sm font-semibold">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    Message sent successfully
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3
                    className="text-2xl text-white font-heading mb-6"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                  >
                    BOOK YOUR FREE CONSULTATION
                  </h3>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-white/50 text-xs font-semibold tracking-widest uppercase block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all duration-200 focus:border-primary focus:bg-white/8"
                      />
                    </div>
                    <div>
                      <label className="text-white/50 text-xs font-semibold tracking-widest uppercase block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all duration-200 focus:border-primary focus:bg-white/8"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-white/50 text-xs font-semibold tracking-widest uppercase block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(305) 000-0000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all duration-200 focus:border-primary focus:bg-white/8"
                    />
                  </div>

                  {/* Goal selector */}
                  <div>
                    <label className="text-white/50 text-xs font-semibold tracking-widest uppercase block mb-2">
                      What's Your Goal? *
                    </label>
                    <select
                      name="goal"
                      required
                      value={formData.goal}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm transition-all duration-200 focus:border-primary appearance-none cursor-pointer"
                      style={{ color: formData.goal ? 'white' : 'rgba(255,255,255,0.3)' }}
                    >
                      <option value="" disabled style={{ color: '#666', background: '#1a1a1a' }}>Select your primary goal</option>
                      {goals.map((goal) => (
                        <option key={goal} value={goal} style={{ color: 'white', background: '#1a1a1a' }}>
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-white/50 text-xs font-semibold tracking-widest uppercase block mb-2">
                      Tell Javi About Yourself
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Your fitness background, current challenges, timeline..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all duration-200 focus:border-primary resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full btn-primary text-white font-bold text-sm tracking-widest uppercase px-6 py-4 rounded-xl flex items-center justify-center gap-3 group"
                  >
                    <span>Book My Free Consultation</span>
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>

                  <p className="text-white/30 text-xs text-center">
                    Free. No commitment. 100% confidential. Javi will respond within 24 hours.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
