const exclusiveServices = [
  {
    title: 'Love Problem Solution',
    subtitle: 'Bring back romance • ಪ್ರೇಮ ಸಮಸ್ಯೆ • محبت کے مسائل',
    desc: 'Resolve unwanted conflicts and strengthen your relationship with genuine Islamic spiritual guidance.',
    img: '/images/services/love-problem.jpg',
  },
  {
    title: 'Marriage Problem Solution',
    subtitle: 'Get married to your dream partner • ವಿವಾಹ ಸಮಸ್ಯೆ',
    desc: 'Have a blissful married life and overcome marriage delays or barriers under expert guidance.',
    img: '/images/services/marriage-solution.jpg',
  },
  {
    title: 'Divorce Problem Solution',
    subtitle: 'Save your marriage • ವಿಚ್ಛೇದನ ಸಮಸ್ಯೆ • طلاق کے مسائل',
    desc: 'Get powerful marriage remedies to save your marriage from divorce and restore peace and trust.',
    img: '/images/services/divorce-problem.jpg',
  },
  {
    title: 'Family Dispute Solution',
    subtitle: 'Bring peace at home • ಕುಟುಂಬ ಕಲಹ • خاندانی جھگڑے',
    desc: 'Resolve domestic conflicts and misunderstandings among family members with Dua, Ilm, and Amal.',
    img: '/images/services/family-dispute.jpg',
  },
  {
    title: 'Vashikaran Services',
    subtitle: 'Restore harmony • ವಶೀಕರಣ • واشیکرن',
    desc: 'Remove unwanted negative influences and regain peace with effective Islamic spiritual remedies.',
    img: '/images/services/vashikaran.jpg',
  },
  {
    title: 'Black Magic Removal',
    subtitle: 'Protect from evil • ಕಾಲಾ ಜಾದು • سیاہ جادو کا خاتمہ',
    desc: 'Perform authentic Islamic prayers and spiritual protection to remove black magic from your life.',
    img: '/images/services/black-magic.jpg',
  },
  {
    title: 'Evil Eye (Nazar) Removal',
    subtitle: 'Protection from Nazar • ಕಣ್ಣಿನ ದೋಷ • نظر بد',
    desc: 'Remove harmful effects of the evil eye, jealousy, and rivalry from your family and business.',
    img: '/images/services/evil-eye.jpg',
  },
  {
    title: 'Career & Business Growth',
    subtitle: 'Open doors of success • ವ್ಯಾಪಾರ ಮತ್ತು ಉದ್ಯೋಗ',
    desc: 'Get powerful spiritual remedies to remove obstacles and achieve growth in your job and business.',
    img: '/images/services/career-business.jpg',
  },
  {
    title: 'Court & Legal Matters',
    subtitle: 'Favorable resolution • ಅದಾಲತ್ ಸಮಸ್ಯೆ • عدالتی مسائل',
    desc: 'Spiritual guidance for property disputes, court cases, and resolving long-standing legal matters.',
    img: '/images/services/court-legal.jpg',
  },
]

const Services = () => {
  return (
    <section id="services" className="relative bg-white border-t border-ref-orange py-12 md:py-[50px]">
      <div className="max-w-[1140px] mx-auto px-4">
        {/* Heading matching screenshot: Our Exclusive (red) Services */}
        <div className="text-center mb-14">
          <h2 className="font-serif-display text-[34px] md:text-[48px] font-black text-ref-dark leading-tight">
            Our <span className="text-[#C80000]">Exclusive</span> Services
          </h2>
        </div>

        {/* 3-Column Grid matching screenshot 100% */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14 pt-6">
          {exclusiveServices.map((service) => (
            <div key={service.title} className="flex flex-col items-center group">
              {/* Rotating golden mandala ring BEHIND circular service image */}
              <div className="relative w-[220px] h-[220px] flex items-center justify-center z-10 -mb-[105px]">
                <img
                  src="/images/round-logoaa.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-contain spin-slow pointer-events-none select-none"
                />
                <img
                  src={service.img}
                  alt={service.title}
                  className="relative z-10 w-[170px] h-[170px] rounded-full border-2 border-ref-gold object-cover shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Dark green card with full-width red title ribbon */}
              <div className="w-full ref-card-gradient border border-ref-olive rounded-[12px] pt-[118px] pb-6 text-center shadow-lg flex-1 flex flex-col justify-between overflow-hidden">
                <div>
                  {/* Full-width red banner ribbon */}
                  <div className="bg-[#C80000] py-2.5 px-4 mb-3 shadow-sm">
                    <h3 className="font-serif-display text-[22px] md:text-[24px] font-black text-white leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  {/* Bold white subtitle */}
                  <h4 className="text-[13.5px] md:text-[14.5px] font-bold text-white px-4 mb-2 leading-snug">
                    {service.subtitle}
                  </h4>

                  {/* Description */}
                  <p className="text-[12.5px] md:text-[13px] font-normal leading-[1.45] text-white/90 px-4">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 px-4 border-t border-white/10">
                  <a
                    href="https://wa.me/919945854765"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-ref-gold hover:bg-white text-ref-dark font-bold text-xs px-5 py-1.5 rounded-full transition-colors"
                  >
                    Consult Now →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
