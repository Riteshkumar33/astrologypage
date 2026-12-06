import { useState, useEffect } from 'react'

const slides = [
  {
    src: '/images/home/Gemini_Generated_Image_3qgggl3qgggl3qgg.png',
    alt: 'Love Marriage & Relationship Solutions - Syed Moula',
  },
  {
    src: '/images/home/Gemini_Generated_Image_dgkopxdgkopxdgko.png',
    alt: 'Black Magic & Vashikaran Removal - Syed Moula',
  },
  {
    src: '/images/home/Gemini_Generated_Image_skvnrdskvnrdskvn.png',
    alt: 'Family, Health & Peace of Mind - Syed Moula',
  },
]

const HeroBanner = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative bg-ref-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative">
        <div className="relative w-full aspect-[16/9] bg-ref-dark overflow-hidden">
          {slides.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${
                idx === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Prev / Next Controls */}
          <button
            onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-ref-dark/80 hover:bg-ref-dark text-ref-gold border border-ref-gold/60 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrent((current + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-ref-dark/80 hover:bg-ref-dark text-ref-gold border border-ref-gold/60 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            aria-label="Next slide"
          >
            ›
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === current ? 'bg-ref-gold w-6' : 'bg-white/60'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
