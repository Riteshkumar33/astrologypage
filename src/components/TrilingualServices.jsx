const kannadaServices = [
  'ಪ್ರೇಮದಲ್ಲಿ ಯಶಸ್ಸು',
  'ಮದುವೆ ಸಮಸ್ಯೆ ಪರಿಹಾರ',
  'ವೈವಾಹಿಕ ಜೀವನ ಸುಖ',
  'ಕೋರ್ಟ್ & ಕಾನೂನು ಸಮಸ್ಯೆ',
  'ವ್ಯಾಪಾರದಲ್ಲಿ ಲಾಭ',
  'ಉದ್ಯೋಗದಲ್ಲಿ ಪ್ರಗತಿ',
  'ಆರೋಗ್ಯ ಸಮಸ್ಯೆ ಪರಿಹಾರ',
  'ಜೀವನದ ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳಿಗೆ ಪರಿಹಾರ',
]

const englishServices = [
  'Love & Marriage Problems',
  'Divorce & Relationship Issues',
  'Family & Domestic Disputes',
  'Business & Career Growth',
  'Health & Mental Peace',
  'Court & Legal Matters',
  'Property & Financial Problems',
  'Education & Foreign Opportunities',
  'Negative Energy & Black Magic Removal',
  'All Life Problems & Solutions',
]

const urduServices = [
  'محبت اور شادی کے مسائل',
  'طلاق اور رشتہ کے مسائل',
  'خاندانی جھگڑے اور گھریلو مسائل',
  'کاروبار اور روزگار میں ترقی',
  'صحت اور ذہنی سکون',
  'عدالتی اور قانونی مسائل',
  'جائیداد اور مالی مسائل',
  'تعلیم اور بیرون ملک مواقع',
  'منفی توانائی اور سیاہ جادو کا خاتمہ',
  'ہر قسم کے روحانی مسائل کا حل',
]

const TrilingualServices = () => {
  return (
    <section id="trilingual" className="bg-gray-50 border-t border-ref-orange py-12">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-serif-display text-[30px] md:text-[40px] font-black text-ref-dark">
            We Provide Solutions For
          </h2>
          <p className="text-ref-body text-sm mt-1">
            Available in Kannada, English & Urdu — Online & Offline Consultation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Kannada */}
          <div className="ref-card-gradient border-2 border-ref-gold rounded-[12px] overflow-hidden shadow-lg">
            <div className="bg-ref-gold py-3 px-4 text-center">
              <h3 className="kannada-text text-ref-dark font-bold text-lg">☪ ನಮ್ಮ ಸೇವೆಗಳು</h3>
            </div>
            <ul className="p-5 space-y-2.5">
              {kannadaServices.map((s) => (
                <li key={s} className="flex items-start gap-2 kannada-text text-white/90 text-sm">
                  <span className="text-ref-gold">◈</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* English */}
          <div className="ref-card-gradient border-2 border-ref-gold rounded-[12px] overflow-hidden shadow-lg">
            <div className="bg-ref-dark border-b-2 border-ref-gold py-3 px-4 text-center">
              <h3 className="text-ref-gold font-bold text-lg">✦ Our Services ✦</h3>
            </div>
            <ul className="p-5 space-y-2.5">
              {englishServices.map((s) => (
                <li key={s} className="flex items-start gap-2 text-white/90 text-sm">
                  <span className="text-ref-gold">✔</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="mx-5 mb-5 text-center bg-ref-gold/15 border border-ref-gold/40 rounded-lg p-2.5">
              <p className="text-ref-gold font-bold text-xs italic">"Your Problems - Our Priority"</p>
            </div>
          </div>

          {/* Urdu */}
          <div className="ref-card-gradient border-2 border-ref-gold rounded-[12px] overflow-hidden shadow-lg">
            <div className="bg-ref-gold py-3 px-4 text-center">
              <h3 className="urdu-text text-ref-dark font-bold text-lg text-center">☪ ہماری خدمات</h3>
            </div>
            <ul className="p-5 space-y-2.5">
              {urduServices.map((s) => (
                <li key={s} className="flex items-start gap-2 urdu-text text-white/90 text-sm">
                  <span className="text-ref-gold">✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrilingualServices
