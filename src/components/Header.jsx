import { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Dark Green Announcement Bar */}
      <div className="bg-ref-dark border-b border-ref-gold/30 py-2">
        <div className="max-w-[1140px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
          <p className="text-ref-gold font-medium text-center md:text-left">
            Love Problems? Black Magic? Feel Free To Consult Aamil Kamil Syed Moula – Astrologer in Bangalore
          </p>
          <div className="flex items-center gap-3 text-white/90">
            <span className="text-ref-gold font-semibold">📍 Karnataka & All Over India</span>
            <span className="text-white/30">|</span>
            <a href="tel:9945854765" className="hover:text-ref-gold transition-colors font-semibold">
              📞 +91-9945854765
            </a>
          </div>
        </div>
      </div>

      {/* Middle White Brand + CTA + Stats Bar */}
      <div className="bg-white py-3 border-b border-gray-200">
        <div className="max-w-[1140px] mx-auto px-4 flex flex-wrap justify-between items-center gap-4">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-ref-dark border-2 border-ref-gold flex items-center justify-center shrink-0">
              <span className="text-ref-gold text-2xl">☪</span>
            </div>
            <div>
              <span className="font-serif-display text-2xl font-black text-ref-dark block leading-none">
                Syed Moula
              </span>
              <span className="text-xs font-semibold text-ref-olive tracking-wide">
                Aamil Kamil • Astrologer & Consultation
              </span>
            </div>
          </a>

          {/* Center CTA & Benefits */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-ref-dark uppercase tracking-wide">
                Thousand Of People Get Benefits
              </p>
              <p className="text-[11px] text-gray-600">100% Confidential • Genuine Guidance</p>
            </div>
            <a
              href="tel:9945854765"
              className="bg-ref-dark hover:bg-ref-green text-ref-gold border border-ref-gold px-4 py-2 rounded-md text-xs font-bold transition-colors"
            >
              📞 Call Us
            </a>
            <a
              href="https://wa.me/919945854765"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25d366] hover:bg-[#128c7e] text-white px-4 py-2 rounded-md text-xs font-bold transition-colors"
            >
              💬 Online Chat
            </a>
          </div>

          {/* Right Stats Badges */}
          <div className="hidden lg:flex items-center gap-4 text-center">
            <div className="px-2 border-r border-gray-200">
              <span className="block text-sm font-black text-ref-dark">100%</span>
              <span className="block text-[10px] font-semibold text-ref-olive uppercase">Happy</span>
            </div>
            <div className="px-2 border-r border-gray-200">
              <span className="block text-sm font-black text-ref-dark">24/7</span>
              <span className="block text-[10px] font-semibold text-ref-olive uppercase">Services On</span>
            </div>
            <div className="px-2">
              <span className="block text-sm font-black text-ref-dark">100%</span>
              <span className="block text-[10px] font-semibold text-ref-olive uppercase">Effective</span>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-ref-dark border border-ref-dark/20 p-2 rounded"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="ref-nav-gradient border-y border-ref-gold/60 hidden lg:block">
        <div className="max-w-[1140px] mx-auto px-4 flex items-center justify-center gap-7 py-2.5">
          {[
            { label: 'Home', href: '#home' },
            { label: 'About Us', href: '#about' },
            { label: 'Exclusive Services', href: '#services' },
            { label: 'Kannada & Urdu Services', href: '#trilingual' },
            { label: 'Gallery', href: '#gallery' },
            { label: 'Contact Us', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white hover:text-ref-gold text-[13px] font-semibold tracking-wide transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden bg-ref-dark border-b border-ref-gold py-3 px-4 space-y-2">
          {[
            { label: 'Home', href: '#home' },
            { label: 'About Us', href: '#about' },
            { label: 'Exclusive Services', href: '#services' },
            { label: 'Kannada & Urdu Services', href: '#trilingual' },
            { label: 'Gallery', href: '#gallery' },
            { label: 'Contact Us', href: '#contact' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-ref-gold text-sm font-medium py-1.5 border-b border-white/10"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex gap-2">
            <a href="tel:9945854765" className="flex-1 text-center bg-ref-gold text-ref-dark py-2 rounded font-bold text-xs">
              📞 Call 9945854765
            </a>
            <a href="https://wa.me/919945854765" className="flex-1 text-center bg-[#25d366] text-white py-2 rounded font-bold text-xs">
              💬 WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
