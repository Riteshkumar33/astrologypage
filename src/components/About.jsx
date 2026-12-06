const About = () => {
  return (
    <section id="about" className="relative py-16 md:py-24 islamic-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0a] via-[#0d2b0d] to-[#0a1f0a]"></div>
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold/70 text-sm tracking-widest uppercase mb-2">About Us</p>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold gold-text mb-4">Syed Moula - Aamil Kamil</h2>
          <div className="gold-divider w-48 mx-auto mb-4"></div>
          <p className="text-gold/80 text-sm italic star-decoration">Famous & Trusted Astrologer</p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-shrink-0">
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20 rounded-2xl blur-sm group-hover:blur-md transition-all"></div>
              <img src="/images/9ec13462-22e3-4420-939a-739adb37aa47.jpg" alt="Syed Moula" className="relative w-72 md:w-96 rounded-xl border-2 border-gold/40 shadow-2xl shadow-black/50 object-cover" />
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-gradient-to-br from-forest-green/50 to-dark-green/80 border border-gold/20 rounded-2xl p-6 md:p-8">
              <h3 className="text-gold text-xl md:text-2xl font-serif-display font-bold mb-4">✦ दुआओं से हर मुश्किल आसान होती है ✦</h3>
              <p className="text-white/80 leading-relaxed mb-4 text-sm md:text-base">Syed Moula is a renowned and trusted Astrologer & Aamil Kamil, providing genuine spiritual guidance and life solutions. With years of experience and deep knowledge of Islamic astrology, he has helped thousands of people overcome their problems and find peace in life.</p>
              <p className="text-white/80 leading-relaxed mb-4 text-sm md:text-base">Whether you are facing love & marriage problems, career obstacles, family disputes, health issues, or any other life challenges, Syed Moula provides effective and confidential solutions through the power of Dua, Ilm, and Amal.</p>
              <p className="text-white/80 leading-relaxed mb-6 text-sm md:text-base">Services are available across Karnataka and all over India, both online and offline. Your trust is our responsibility, and your happiness is our aim.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: '🔒', text: '100% Confidential' },
                  { icon: '✅', text: 'Genuine Guidance' },
                  { icon: '👤', text: 'Experienced & Trusted' },
                  { icon: '⚡', text: 'Fast & Effective Solutions' },
                  { icon: '🌐', text: 'Online & Offline Consultation' },
                  { icon: '📍', text: 'Karnataka & All Over India' },
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <span className="text-lg">{point.icon}</span>
                    <span className="text-gold/90">{point.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 urdu-text bg-dark-green/60 border border-gold/20 rounded-lg p-3">
                <p className="text-gold font-bold text-base">اللہ کے حکم سے ہر مسئلے کا حل</p>
                <p className="text-gold/70 text-sm mt-1">دعا کی طاقت اور اللہ کا کرم</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
