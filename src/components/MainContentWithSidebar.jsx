const whyChooseItems = [
  {
    icon: '🔒',
    title: '100% Confidential',
    desc: 'Your details and personal concerns are kept strictly confidential at every step.',
  },
  {
    icon: '✅',
    title: 'Genuine Guidance',
    desc: 'Authentic spiritual guidance based on Dua, Ilm, and Amal with complete honesty.',
  },
  {
    icon: '⚡',
    title: 'Fast & Effective Results',
    desc: 'Practical Islamic remedies designed to bring peace and positive results quickly.',
  },
  {
    icon: '✨',
    title: 'Positive Life Changes',
    desc: 'Safe, ethical spiritual solutions to remove negative energy and bring harmony.',
  },
  {
    icon: '🙏',
    title: 'Online & Offline',
    desc: 'Personal consultation available both online and in person in Bengaluru.',
  },
  {
    icon: '📍',
    title: 'Karnataka & All India',
    desc: 'Trusted by clients across Bangalore, Karnataka, and all over India.',
  },
]

const MainContentWithSidebar = () => {
  return (
    <section id="about" className="relative bg-white border-t border-ref-orange py-10 md:py-[50px]">
      {/* Subtle pattern overlay matching reference opacity: 0.13 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#031E00 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      ></div>

      <div className="relative max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* LEFT COLUMN (70%) */}
          <div className="w-full md:w-[70%] space-y-6">
            <h1 className="font-serif-display text-[28px] md:text-[35px] font-black text-ref-dark leading-tight">
              Syed Moula Aamil Kamil | Best Astrologer in Bangalore for Love Problems & Black Magic Removal
            </h1>

            <p className="text-[16px] leading-[1.5em] text-ref-body">
              Searching for a trusted <strong>Aamil Kamil</strong> or <strong>Amil Kamil</strong> in Bangalore?{' '}
              <strong>Syed Moula</strong> is a famous Muslim astrologer providing genuine spiritual guidance through{' '}
              <strong>Dua, Ilm, and Amal</strong>. People across Karnataka and India consult him for{' '}
              <strong>love problems</strong>, <strong>black magic removal</strong>, marriage issues, and life challenges —
              with complete confidentiality.
            </p>

            <h2 className="font-serif-display text-[26px] md:text-[35px] font-black text-ref-dark leading-tight pt-2">
              Astrologer for Love Problems, Marriage & Career
            </h2>

            {/* Reference Highlight Callout Box (#FBC50B33 with border-left #FBC50B) */}
            <div className="bg-[#FBC50B33] border-l-2 border-ref-callout py-[12px] pr-[12px] pl-[20px] rounded-bl-[2px]">
              <p className="text-[16px] leading-[1.5em] text-[#1F1F1F] font-medium">
                ✦ <strong>Faith ◆ Guidance ◆ Solution</strong> —{' '}
                <em>Your Problems ▶ Our Guidance ▶ Better Tomorrow.</em>{' '}
                <span className="kannada-text font-semibold text-ref-dark">
                  ನಂಬಿಕೆಯಿಂದ ಬನಿ ◈ ಪರಿಹಾರ ಪಡೆಯಿರಿ
                </span>
              </p>
            </div>

            <p className="text-[16px] leading-[1.5em] text-ref-body">
              If you are facing <strong>love problems</strong>, relationship conflicts, marriage delays, divorce stress,
              family disputes, career setbacks, <strong>black magic</strong> effects, evil eye (Nazar), court cases, or
              health and mental pressure, Syed Moula Aamil Kamil offers personalized spiritual remedies for your
              situation.
            </p>

            <h2 className="font-serif-display text-[26px] md:text-[35px] font-black text-ref-dark leading-tight pt-2">
              Black Magic Removal & Love Problem Solution Specialist
            </h2>

            <p className="text-[16px] leading-[1.5em] text-ref-body">
              As a trusted <strong>Amil Kamil</strong> and astrologer in Bangalore (BTM Layout), Syed Moula helps with{' '}
              <strong>black magic removal</strong>, vashikaran, nazar protection, and{' '}
              <strong>love problem solutions</strong>. Guidance is available <strong>online and offline</strong> across
              Karnataka and all over India.
            </p>

            <h2 className="font-serif-display text-[26px] md:text-[35px] font-black text-ref-dark leading-tight pt-2">
              Contact Syed Moula – Aamil Kamil Today
            </h2>

            <p className="text-[16px] leading-[1.5em] text-ref-body">
              Reach out directly for personal consultation with Bangalore’s trusted Aamil Kamil:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <a
                href="https://wa.me/919945854765"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-ref-dark hover:bg-ref-green text-white p-4 rounded-xl border border-ref-gold transition-colors"
              >
                <span className="text-2xl">💬</span>
                <div>
                  <span className="block text-xs text-ref-gold font-semibold">WhatsApp Consultation</span>
                  <span className="block text-lg font-bold">9945854765</span>
                </div>
              </a>

              <a
                href="tel:8660378533"
                className="flex items-center gap-3 bg-ref-dark hover:bg-ref-green text-white p-4 rounded-xl border border-ref-gold transition-colors"
              >
                <span className="text-2xl">📞</span>
                <div>
                  <span className="block text-xs text-ref-gold font-semibold">Direct Phone Call</span>
                  <span className="block text-lg font-bold">8660378533</span>
                </div>
              </a>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-ref-body space-y-2">
              <p>
                <strong className="text-ref-dark">📍 Address 1:</strong> #3, J Cross Rd, Tavarekere, Krishnappa Garden,
                1st Stage, BTM 1st Stage, Bengaluru, Karnataka 560029
              </p>
              <p>
                <strong className="text-ref-dark">📍 Address 2:</strong> 21/29, 2nd Main Road, near Ayyappa Temple, BTM
                Layout 1st Stage, Bangalore 560029
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN (30% Sidebar) */}
          <aside className="w-full md:w-[30%] space-y-5 md:sticky md:top-28">
            <h2 className="font-serif-display text-[24px] font-black text-ref-dark text-center">
              Why Choose Syed Moula Aamil Kamil?
            </h2>

            {/* 6 Feature Cards in 2-col grid matching post-776.css */}
            <div className="grid grid-cols-2 gap-2">
              {whyChooseItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-ref-green-mid hover:bg-ref-green-hover border-2 border-ref-gold rounded-[12px] py-[15px] px-[7px] text-center transition-colors"
                >
                  <div className="text-2xl mb-1.5">{item.icon}</div>
                  <h3 className="text-[14px] font-semibold leading-[1.1em] text-ref-gold mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[12px] font-normal leading-[1.4em] text-white">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Portrait Card matching reference border: 2px solid #FFBE00, border-radius: 8px */}
            <div className="bg-ref-dark border-2 border-ref-gold rounded-[8px] p-3 text-center">
              <h3 className="font-serif-display text-[22px] font-black text-white mb-2">
                Syed Moula • Aamil Kamil
              </h3>
              <img
                src="/images/2366bcba-be5f-4fa6-93de-3a5708573100.jpg"
                alt="Syed Moula Aamil Kamil Amil Kamil – Astrologer Bangalore love problems black magic removal"
                className="w-full rounded-[6px] border border-ref-gold/50 object-cover mb-3"
              />
              <p className="urdu-text text-ref-gold text-sm font-bold text-center">
                اللہ کے حکم سے ہر مسئلے کا حل
              </p>
              <p className="text-white/80 text-xs mt-1">Dua · Ilm · Amal — Your Trust, My Responsibility</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default MainContentWithSidebar
