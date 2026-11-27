const categories = [
  { icon: '❤️', label: 'Love Problem' },
  { icon: '💑', label: 'Marriage Problem' },
  { icon: '💼', label: 'Career Problem' },
  { icon: '🏥', label: 'Health Problem' },
  { icon: '👨‍👩‍👧', label: 'Family Problem' },
  { icon: '⚖️', label: 'Court Problem' },
  { icon: '🔮', label: 'Vashikaran & Black Magic' },
  { icon: '🏠', label: 'Property Problem' },
  { icon: '⭐', label: 'All Life Problems' },
]

const CategoryBar = () => {
  return (
    <section className="ref-nav-gradient border-t border-ref-gold/50 py-5">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4 md:gap-5">
          {categories.map((cat, idx) => (
            <div
              key={cat.label}
              className="flex items-center gap-2 text-white/95 hover:text-ref-gold transition-colors cursor-pointer"
            >
              <span className="text-lg">{cat.icon}</span>
              <span className="text-xs md:text-sm font-medium">{cat.label}</span>
              {idx < categories.length - 1 && (
                <span className="text-ref-gold/40 ml-2 hidden md:inline">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryBar
