const ContactCTA = () => {
  return (
    <section id="contact" className="bg-gray-50 border-t border-ref-orange py-12">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="ref-card-gradient border-2 border-ref-gold rounded-[12px] p-8 md:p-10 text-center shadow-xl">
          <h2 className="font-serif-display text-2xl md:text-4xl font-black text-ref-gold mb-2">
            Contact For Personal Consultation
          </h2>
          <p className="text-white/80 text-sm md:text-base mb-6">(Online & Offline • 100% Confidential)</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
            <a
              href="https://wa.me/919945854765"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25d366] hover:bg-[#128c7e] text-white px-7 py-3.5 rounded-full font-bold text-xl transition-colors shadow-lg"
            >
              <span>💬</span>
              <span>9945854765</span>
            </a>

            <a
              href="tel:8660378533"
              className="flex items-center gap-3 bg-ref-gold hover:bg-white text-ref-dark px-7 py-3.5 rounded-full font-bold text-xl transition-colors shadow-lg"
            >
              <span>📞</span>
              <span>8660378533</span>
            </a>

            <a
              href="https://www.instagram.com/reel/DQe90AsEpYd/?avpt=MWhxaXBpOTI5Y25xbQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white px-7 py-3.5 rounded-full font-bold text-xl transition-opacity shadow-lg"
            >
              <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm9.5 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>

          <p className="font-serif-display text-xl font-bold text-white">Syed Moula • Aamil Kamil</p>
          <div className="text-ref-gold-soft text-sm mt-3 space-y-2 max-w-xl mx-auto">
            <p>
              📍 #3, J Cross Rd, Tavarekere, Krishnappa Garden, 1st Stage, BTM 1st Stage, Bengaluru, Karnataka 560029
            </p>
            <p>
              📍 21/29, 2nd Main Road, near Ayyappa Temple, BTM Layout 1st Stage, Bangalore 560029
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
