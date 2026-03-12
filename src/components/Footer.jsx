const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/javifitnessmiaami',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
    color: 'hover:text-pink-400 hover:border-pink-400/50',
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@javifitnessmiaami',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.95a8.16 8.16 0 004.77 1.52V7.02a4.86 4.86 0 01-1-.33z"/>
      </svg>
    ),
    color: 'hover:text-white hover:border-white/50',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@javifitnessmiaami',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
        <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="#0A0A0A"/>
      </svg>
    ),
    color: 'hover:text-red-500 hover:border-red-500/50',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/javifitnessmiaami',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
    color: 'hover:text-blue-500 hover:border-blue-500/50',
  },
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Transformations', href: '#gallery' },
  { label: 'About Javi', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Book Consult', href: '#contact' },
]

const Footer = () => {
  return (
    <footer className="relative bg-dark overflow-hidden">
      {/* Top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      {/* Pre-footer CTA band */}
      <div className="relative bg-gradient-to-r from-primary/20 via-primary/10 to-secondary/20 py-10 lg:py-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white font-heading mb-3"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.04em' }}
          >
            READY TO CHANGE YOUR LIFE?
          </h2>
          <p className="text-white/60 text-sm lg:text-base mb-6 max-w-lg mx-auto">
            The best time to start was yesterday. The second best time is right now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="btn-primary text-white font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full inline-block"
            >
              Book Free Consultation
            </a>
            <a
              href="tel:+13055550190"
              className="btn-secondary font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full inline-flex items-center justify-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.96 5.96l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Call (305) 555-0190
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2.5">
                  <path d="M6 4v16M18 4v16M6 12h12M3 8h3M18 8h3M3 16h3M18 16h3"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-white text-2xl font-heading"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.15em' }}
                >
                  JAVI FITNESS
                </span>
                <span className="gradient-text text-xs font-bold tracking-widest uppercase" style={{ fontSize: '9px', letterSpacing: '0.3em' }}>
                  MIAMI
                </span>
              </div>
            </a>

            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Miami's premier personal training studio based in Brickell. Transforming bodies, building confidence, and changing lives — one rep at a time.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-white/50 transition-all duration-200 ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-primary text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-primary transition-all duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+13055550190" className="text-white/50 hover:text-primary text-sm transition-colors flex items-center gap-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.96 5.96l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  (305) 555-0190
                </a>
              </li>
              <li>
                <a href="mailto:javi@javifitnessmiaami.com" className="text-white/50 hover:text-secondary text-sm transition-colors flex items-center gap-2 break-all">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  javi@javifitnessmiaami.com
                </a>
              </li>
              <li className="text-white/50 text-sm flex items-start gap-2">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                Brickell, Miami FL
              </li>
              <li className="text-white/50 text-sm flex items-start gap-2">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
                <span>Mon–Fri 6am–8pm<br/>Sat 7am–2pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Javi Fitness Miami. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <span>Built with</span>
            <span className="text-accent">♥</span>
            <span>in Miami, FL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
