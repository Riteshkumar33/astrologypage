const reasons = [
  { icon: '🔒', title: '100% Confidential', desc: 'Your privacy is our top priority. All consultations are completely confidential.' },
  { icon: '✅', title: 'Genuine Guidance', desc: 'Authentic and honest spiritual guidance based on years of knowledge and experience.' },
  { icon: '👤', title: 'Experienced & Trusted', desc: 'Trusted by thousands of clients across Karnataka and all over India.' },
  { icon: '⚡', title: 'Fast & Effective Solutions', desc: 'Quick and powerful solutions that show results in a short period.' },
  { icon: '🌐', title: 'Online & Offline Consultation', desc: 'Flexible consultation options - visit in person or consult online from anywhere.' },
]

const WhyChooseUs = () => {
  return (
    <section className="relative py-16 md:py-24 islamic-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0a] via-[#102810] to-[#0a1f0a]"></div>
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold/70 text-sm tracking-widest uppercase mb-2">Our Promise</p>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold gold-text mb-4">Why Choose Us?</h2>
          <div className="gold-divider w-48 mx-auto mb-4"></div>
          <p className="text-gold italic text-sm md:text-base">✦ Duaon Se Har Mushkil Ka Hal ✦</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, idx) => (
            <div key={idx} className="glow-card bg-gradient-to-br from-forest-green/30 to-dark-green/60 rounded-xl p-6 flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">{r.icon}</div>
              <h3 className="text-gold font-bold text-lg mb-2">{r.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
          <div className="glow-card bg-gradient-to-br from-gold/10 to-gold/5 rounded-xl p-6 flex flex-col items-center justify-center text-center border border-gold/30">
            <div className="text-4xl mb-4">☪️</div>
            <p className="urdu-text text-gold text-lg font-bold mb-2">ہر سمسیا کا حل، دعا اور علم سے</p>
            <p className="text-white/70 text-sm italic">"Every problem has a solution through prayer and knowledge"</p>
            <div className="mt-4 text-gold/60 text-xs">
              <p>Dua · Ilm · Amal</p>
              <p>Your Trust, My Responsibility</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
