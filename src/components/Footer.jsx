const Footer = () => {
  return (
    <footer className="bg-ref-dark text-white border-t-2 border-ref-gold">
      <div className="max-w-[1140px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 md:min-h-[44px] mb-4">
              <div className="w-11 h-11 rounded-full border-2 border-ref-gold flex items-center justify-center bg-ref-green shrink-0">
                <span className="text-ref-gold text-xl">☪</span>
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-black text-ref-gold leading-tight">Syed Moula</h3>
                <p className="text-ref-gold-soft text-xs">Aamil Kamil • Astrologer</p>
              </div>
            </div>
            <p className="text-white/75 text-sm leading-relaxed">
              Famous & Trusted Muslim Astrologer providing genuine spiritual guidance and life solutions across
              Bangalore, Karnataka, and all over India.
            </p>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-serif-display text-lg font-bold text-ref-gold md:min-h-[44px] flex items-center mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                'Love Problem Solution',
                'Marriage Problem Solution',
                'Divorce Problem Solution',
                'Vashikaran Specialist',
                'Black Magic Removal',
                'Evil Eye & Family Dispute',
              ].map((s) => (
                <li key={s}>
                  <a href="#services" className="inline-flex items-start gap-2 hover:text-ref-gold transition-colors">
                    <span className="shrink-0 text-ref-gold/90">✦</span>
                    <span>{s}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif-display text-lg font-bold text-ref-gold md:min-h-[44px] flex items-center mb-4">
              Contact Details
            </h4>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href="https://wa.me/919945854765"
                  className="inline-flex items-start gap-2 hover:text-ref-gold transition-colors"
                >
                  <span className="shrink-0">💬</span>
                  <span>WhatsApp: +91-9945854765</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:8660378533"
                  className="inline-flex items-start gap-2 hover:text-ref-gold transition-colors"
                >
                  <span className="shrink-0">📞</span>
                  <span>Phone: +91-8660378533</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/reel/DQe90AsEpYd/?avpt=MWhxaXBpOTI5Y25xbQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-ref-gold transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0 mt-0.5 text-pink-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm9.5 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/75 leading-relaxed">
                <span className="shrink-0">📍</span>
                <span>#3, J Cross Rd, Tavarekere, Krishnappa Garden, 1st Stage, BTM 1st Stage, Bengaluru, Karnataka 560029</span>
              </li>
              <li className="flex items-start gap-2 text-white/75 leading-relaxed">
                <span className="shrink-0">📍</span>
                <span>21/29, 2nd Main Road, near Ayyappa Temple, BTM Layout 1st Stage, Bangalore 560029</span>
              </li>
              <li className="flex items-start gap-2 text-ref-gold font-semibold">
                <span className="shrink-0">🌏</span>
                <span>Karnataka & All Over India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Gold Bar */}
      <div className="bg-ref-gold text-ref-dark py-2.5 px-4">
        <div className="max-w-[1140px] mx-auto flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5 text-xs md:text-sm font-bold text-center">
          <span>📍 Karnataka & All Over India</span>
          <span className="hidden md:inline" aria-hidden="true">|</span>
          <span>100% Confidential</span>
          <span className="hidden md:inline" aria-hidden="true">|</span>
          <span>Genuine Guidance</span>
          <span className="hidden md:inline" aria-hidden="true">|</span>
          <span>Your Happiness Is Our Aim</span>
        </div>
      </div>

      <div className="bg-[#021400] py-3 pl-4 pr-24 sm:px-4 text-left sm:text-center text-xs text-white/50 border-t border-[#FFFFFF1C]">
        © {new Date().getFullYear()} Syed Moula – Astrologer & Consultation Services. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
