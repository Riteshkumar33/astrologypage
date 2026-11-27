const cards = [
  { title: 'Love & Marriage Problem', titleKn: 'ಪ್ರೇಮ & ಮದುವೆ ಸಮಸ್ಯೆ', titleUr: 'محبت اور شادی کے مسائل', icon: '❤️', color: 'from-red-900/40 to-red-800/20', border: 'border-red-500/30' },
  { title: 'Family Dispute', titleKn: 'ಕುಟುಂಬ ಕಲಹ', titleUr: 'خاندانی جھگڑے', icon: '👨‍👩‍👧‍👦', color: 'from-orange-900/40 to-orange-800/20', border: 'border-orange-500/30' },
  { title: 'Vashikaran', titleKn: 'ವಶೀಕರಣ', titleUr: 'واشیکرن', icon: '🔮', color: 'from-purple-900/40 to-purple-800/20', border: 'border-purple-500/30' },
  { title: 'Evil Eye Removal', titleKn: 'ಕಣ್ಣಿನ ದೋಷ', titleUr: 'نظر بد', icon: '👁️', color: 'from-blue-900/40 to-blue-800/20', border: 'border-blue-500/30' },
]

const ServiceCards = () => {
  return (
    <section className="relative py-12 md:py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d2b0d] to-[#0a1f0a]"></div>
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, idx) => (
            <div key={idx} className={`glow-card bg-gradient-to-br ${c.color} border ${c.border} rounded-2xl p-6 text-center group cursor-pointer overflow-hidden relative`}>
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/20 rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/20 rounded-bl-2xl"></div>
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{c.icon}</div>
              <h3 className="text-gold font-bold text-lg mb-2">{c.title}</h3>
              <p className="kannada-text text-white/70 text-sm mb-1">{c.titleKn}</p>
              <p className="urdu-text text-white/70 text-sm">{c.titleUr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceCards
