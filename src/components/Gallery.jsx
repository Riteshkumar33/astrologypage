const images = [
  { src: '/images/0195862d-8efd-4fa6-885b-a3d9c8de7c75.jpg', alt: 'Syed Maula - Complete Services Banner' },
  { src: '/images/4dc0b9e0-a6cb-4b6c-8c6a-6cdb4f124179.jpg', alt: 'Syed Maula - Famous & Trusted Astrologer' },
  { src: '/images/6534476c-13b4-4795-8c57-d7f5a22c17ae.jpg', alt: 'Syed Maula - Faith Guidance Solution' },
  { src: '/images/b7893a19-bd73-4ee3-96b2-80fde9fda2ea.jpg', alt: 'Syed Maula - Service Categories' },
  { src: '/images/db509bc3-8670-490d-9af5-288b32a8e876.jpg', alt: 'Syed Maula - All Services Overview' },
  { src: '/images/9ec13462-22e3-4420-939a-739adb37aa47.jpg', alt: 'Syed Maula - Our Services & Why Choose Us' },
]

const Gallery = () => {
  return (
    <section id="gallery" className="bg-white border-t border-ref-orange py-12">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-[30px] md:text-[40px] font-black text-ref-dark">
            Consultation Banners & Gallery
          </h2>
          <p className="text-ref-body text-sm mt-1">Syed Maula — Astrologer & Consultation Services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.src}
              className="rounded-[12px] overflow-hidden border-2 border-ref-gold/60 shadow-md hover:shadow-xl transition-shadow group bg-ref-dark"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3 bg-ref-dark text-center">
                <p className="text-ref-gold text-xs font-semibold">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
