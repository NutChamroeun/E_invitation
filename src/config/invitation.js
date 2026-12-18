/**
 * ════════════════════════════════════════════════════════════════════
 *  INVITATION CONTENT — edit this file to customize the whole website.
 * ════════════════════════════════════════════════════════════════════
 *
 *  • Photos live in public/images/. Reference them by base name
 *    (e.g. 'couple-angkor-embrace'); `npm run images` generates the
 *    -480.webp / -800.webp variants from the "layout design" folder.
 *  • Music: put an .mp3 in public/audio/ and set music.src below.
 *  • Personalize per guest with a URL parameter:  ?guest=លោក សុខា
 */

export const invitation = {
  couple: {
    groom: { khmer: 'សុខ វិសាល', english: 'Sok Visal' },
    bride: { khmer: 'ចាន់ សុភា', english: 'Chan Sophea' },
  },

  parents: {
    groom: { father: 'លោក សុខ សំណាង', mother: 'លោកស្រី ម៉ៅ សុខា' },
    bride: { father: 'លោក ចាន់ ធារ៉ា', mother: 'លោកស្រី លី ស្រីពៅ' },
  },

  /** First ceremony of the day — the countdown counts down to this moment. */
  date: '2027-02-20T07:00:00+07:00',
  /** Optional Khmer lunar date line, e.g. 'ត្រូវនឹងថ្ងៃ ... កើត ខែ... ឆ្នាំ...' (leave '' to hide). */
  lunarDate: '',

  venue: {
    khmer: 'មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ',
    english: 'Diamond Island Convention & Exhibition Center',
    address: 'កោះពេជ្រ សង្កាត់ទន្លេបាសាក់ ខណ្ឌចំការមន រាជធានីភ្នំពេញ',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Diamond+Island+Convention+and+Exhibition+Center+Phnom+Penh',
  },

  /** Short summary shown in the Wedding Information section. */
  scheduleSummary: [
    { time: '07:00', khmer: 'ពិធីមង្គលការពេលព្រឹក', english: 'Traditional Ceremonies' },
    { time: '17:00', khmer: 'ពិធីជប់លៀងទទួលភ្ញៀវ', english: 'Wedding Reception' },
  ],

  /**
   * Ceremony timeline. `icon` is one of:
   * 'procession' | 'chanting' | 'blessing' | 'haircut' | 'sompeah' | 'reception'
   */
  ceremonies: [
    {
      time: '07:00',
      icon: 'procession',
      khmer: 'ពិធីហែជំនូន',
      english: 'Gift Procession',
      description: 'ក្បួនហែជំនូនរបស់ខាងកូនកំលោះ នាំយកផ្លែឈើ និងនំចំណីជាច្រើនមុខ ដើម្បីគោរពជូនមាតាបិតាខាងកូនក្រមុំ។',
    },
    {
      time: '08:00',
      icon: 'chanting',
      khmer: 'ពិធីសូត្រមន្ត',
      english: 'Monks’ Blessing',
      description: 'ព្រះសង្ឃចម្រើនព្រះបរិត្ត ប្រសិទ្ធពរជ័យសិរីមង្គល ដល់កូនកំលោះ និងកូនក្រមុំ។',
    },
    {
      time: '09:00',
      icon: 'blessing',
      khmer: 'ពិធីជ័យមង្គល',
      english: 'Auspicious Blessing',
      description: 'ពិធីបួងសួងសុំសេចក្ដីសុខ សេចក្ដីចម្រើន និងជ័យមង្គល ដល់គូស្វាមីភរិយាថ្មី។',
    },
    {
      time: '10:00',
      icon: 'haircut',
      khmer: 'ពិធីកាត់សក់',
      english: 'Hair-Cutting Ceremony',
      description: 'ពិធីកាត់សក់បង្កក់សិរី ដើម្បីជម្រះនូវអ្វីៗពីអតីតកាល និងចាប់ផ្ដើមជីវិតថ្មីប្រកបដោយសេចក្ដីបរិសុទ្ធ។',
    },
    {
      time: '11:00',
      icon: 'sompeah',
      khmer: 'ពិធីសំពះផ្ទឹម',
      english: 'Sompeah Ptem',
      description: 'កូនកំលោះ និងកូនក្រមុំ សំពះគោរពដូនតា និងមាតាបិតា ជាសញ្ញានៃការរួបរួមជាគូស្រករ។',
    },
    {
      time: '17:00',
      icon: 'reception',
      khmer: 'ពិធីទទួលភ្ញៀវ',
      english: 'Wedding Reception',
      description: 'ពិធីជប់លៀងទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស ប្រកបដោយភាពរីករាយ និងកក់ក្ដៅ។',
    },
  ],

  hero: { photo: 'couple-angkor-embrace' },

  /** Gallery photos (base names in public/images). */
  gallery: [
    { photo: 'couple-angkor-lake', alt: 'Couple at Angkor Wat' },
    { photo: 'couple-golden-closeup', alt: 'Couple in golden traditional attire' },
    { photo: 'couple-lotus-garland', alt: 'Couple holding lotus garlands' },
    { photo: 'couple-angkor-portraits', alt: 'Portraits at Angkor Wat' },
    { photo: 'couple-emerald-walk', alt: 'Couple in emerald Khmer attire' },
    { photo: 'couple-ceremony-burgundy', alt: 'Couple at the ceremony' },
    { photo: 'couple-sage-portrait', alt: 'Couple portrait in sage silk' },
    { photo: 'couple-angkor-embrace', alt: 'Couple embracing at Angkor Wat' },
  ],

  music: {
    /** Playlist of wedding songs (auto-advances and loops seamlessly). */
    tracks: [
      { title: 'ស្នេហ៍បរិសុទ្ធ — CHIWAWA', src: './audio/wedding-music.mp3' },
      { title: 'ព្រះថោង — All3rgy', src: './audio/preah-thong.mp3' },
    ],
    volume: 0.3,
    /** Start playing when the guest taps to open the invitation. */
    playOnOpen: true,
  },

  message: {
    heading: 'សូមគោរពអញ្ជើញ',
    body: 'យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្ដម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ។',
    english: 'Together with their families, we joyfully invite you to celebrate our wedding.',
  },

  closing: 'សូមអរគុណចំពោះការចូលរួមជាអធិបតី និងជាសាក្សីក្នុងថ្ងៃដ៏មានអត្ថន័យរបស់យើងខ្ញុំ។',
  closingSub: 'វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។',

  giftQr: {
    enabled: true,
    buttonKhmer: 'ចងដៃតាមរយៈ KHQR',
    buttonEnglish: 'Wedding Gift · Sample QR',
    accountName: 'Sample QR',
    note: 'សូមអរគុណទុកជាមុនចំពោះទឹកចិត្តដ៏ថ្លៃថ្លារបស់ភ្ញៀវកិត្តិយស។',
    /** Set a real KHQR image path (e.g. './images/khqr.webp') to replace the sample QR. */
    imageSrc: '',
  },
}