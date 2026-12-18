/**
 * SINGLE SOURCE OF TRUTH — Client Wedding Configuration
 * Swap values here (plus static meta defaults in index.html & api/invite.js) for any new wedding.
 */
export const INVITATION_CONFIG = {
  edition: 'E3-Ivory-Ribbon',
  siteOrigin: 'https://e3-ivory-ribbon.vercel.app',

  groom: {
    khmerName: 'សុខ វិសាល',
    shortKhmerName: 'វិសាល',
    englishName: 'Sok Visal',
    shortEnglishName: 'Visal',
    roleKh: 'កូនប្រុសនាម',
    roleEn: 'The Groom',
    parents: {
      headingKh: 'មាតាបិតាខាងកូនប្រុស',
      headingEn: 'Groom’s Parents',
      fatherKh: 'លោក សុខ សំណាង',
      motherKh: 'លោកស្រី ម៉ៅ សុខា',
      fatherEn: 'Mr. Sok Samnang',
      motherEn: 'Mrs. Mao Sokha',
    },
  },

  bride: {
    khmerName: 'ចាន់ សុភា',
    shortKhmerName: 'សុភា',
    englishName: 'Chan Sophea',
    shortEnglishName: 'Sophea',
    roleKh: 'កូនស្រីនាម',
    roleEn: 'The Bride',
    parents: {
      headingKh: 'មាតាបិតាខាងកូនស្រី',
      headingEn: 'Bride’s Parents',
      fatherKh: 'លោក ចាន់ ធារ៉ា',
      motherKh: 'លោកស្រី លី ស្រីពៅ',
      fatherEn: 'Mr. Chan Theara',
      motherEn: 'Mrs. Ly Sreypov',
    },
  },

  wedding: {
    // Countdown targets the wedding day celebration in Cambodia (+07:00)
    isoDate: '2027-02-20T07:00:00+07:00',
    receptionIsoDate: '2027-02-20T17:00:00+07:00',
    endIsoDate: '2027-02-20T21:30:00+07:00',
    dateKh: 'ថ្ងៃសៅរ៍ ទី២០ ខែកុម្ភៈ ឆ្នាំ២០២៧',
    dateShortKh: '២០ · ០២ · ២០២៧',
    lunarDateKh: 'ថ្ងៃសៅរ៍ ១៤កើត ខែមាឃ ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០',
    dateEn: 'Saturday, February 20, 2027',
    timeKh: '៥:០០ ល្ងាច',
    timeEn: '5:00 PM Evening Reception',
  },

  venue: {
    nameKh: 'មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ · ភ្នំពេញ',
    hallKh: 'អគារពិព័រណ៍កោះពេជ្រ (Koh Pich Hall A & B)',
    nameEn: 'Diamond Island Convention and Exhibition Center, Phnom Penh',
    addressEn: 'Koh Pich, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh',
    googleMapsUrl:
      'https://maps.google.com/?q=Diamond+Island+Convention+and+Exhibition+Center+Phnom+Penh',
  },

  theme: {
    mainGold: '#C6A24C',
    antiqueGold: '#8A6A1F',
    warmCreamLinen: '#E7DEC9',
    softIvory: '#FBF8F1',
    accentBurgundy: '#7C2338',
    accentEmerald: '#1F5648',
    accentBlush: '#E8C5C8',
  },

  hero: {
    headerKh: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
    headerEn: 'The Wedding Celebration',
    portraitBase: 'couple-hero',
    portraitAltKh: 'រូបភាពគូស្វាមីភរិយា សុខ វិសាល និង ចាន់ សុភា ក្នុងឈុតប្រពៃណីខ្មែរពណ៌មាស',
  },

  formalCard: {
    badgeEn: 'Formal Wedding Invitation',
    titleKh: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
    salutationKh: 'សូមគោរពអញ្ជើញ',
    defaultGuestTitleKh: 'ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា',
    paragraphsKh: [
      'យើងខ្ញុំជាមាតាបិតាទាំងសងខាង មានកិត្តិយសសូមគោរពអញ្ជើញ ភ្ញៀវកិត្តិយសទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាសាក្សីដ៏ខ្ពង់ខ្ពស់ ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ កូនប្រុស-កូនស្រី របស់យើងខ្ញុំទាំងពីរ។',
      'ព្រមទាំងអញ្ជើញពិសាភោជនាហារពេលល្ងាច ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តី ជ័យមង្គល វិបុលសុខ មហាប្រសើរ ដល់គូស្វាមីភរិយាថ្មី នៅមជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ រាជធានីភ្នំពេញ ដោយមេត្រីភាព។',
    ],
    apologyKh: 'សូមមេត្តាអធ្យាស្រ័យ ប្រសិនបើពុំបានជូនលិខិតអញ្ជើញដោយផ្ទាល់ដៃ។',
  },

  ceremonies: [
    {
      id: 'procession',
      timeKh: '៧:០០ ព្រឹក',
      timeEn: '07:00 AM',
      titleKh: 'ពិធីហែជំនូន',
      titleEn: 'Groom’s Gift Procession',
      icon: 'procession',
    },
    {
      id: 'monks',
      timeKh: '៨:០០ ព្រឹក',
      timeEn: '08:00 AM',
      titleKh: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត',
      titleEn: 'Monks’ Chanting & Blessing',
      icon: 'lotus',
    },
    {
      id: 'blessing',
      timeKh: '៩:០០ ព្រឹក',
      timeEn: '09:00 AM',
      titleKh: 'ពិធីជ័យមង្គល និងបំពាក់ចិញ្ចៀន',
      titleEn: 'Auspicious Ring Exchange',
      icon: 'rings',
    },
    {
      id: 'haircut',
      timeKh: '១០:០០ ព្រឹក',
      timeEn: '10:00 AM',
      titleKh: 'ពិធីកាត់សក់បង្កក់សិរី',
      titleEn: 'Symbolic Hair-Cutting Ceremony',
      icon: 'scissors',
    },
    {
      id: 'sompeah',
      timeKh: '១១:០០ ព្រឹក',
      timeEn: '11:00 AM',
      titleKh: 'ពិធីសំពះផ្ទឹម និងចងដៃ',
      titleEn: 'Sompeah Ptem & Sacred Thread Tying',
      icon: 'knot',
    },
    {
      id: 'reception',
      timeKh: '៥:០០ ល្ងាច',
      timeEn: '05:00 PM',
      titleKh: 'ពិធីទទួលភ្ញៀវពិសាភោជនាហារ',
      titleEn: 'Evening Gala Dinner & Reception',
      icon: 'banquet',
    },
  ],

  gallery: [
    {
      id: 'p01',
      base: 'couple-01',
      captionKh: 'ក្តីស្រឡាញ់ដ៏កក់ក្ដៅក្នុងឈុតប្រពៃណីខ្មែរពណ៌មាស',
      captionEn: 'A love that feels like home in royal Khmer gold',
    },
    {
      id: 'p02',
      base: 'couple-02',
      captionKh: 'ស្នាមញញឹម និងបាច់ផ្កាថ្ងៃមង្គល',
      captionEn: 'Together through every cherished moment',
    },
    {
      id: 'p03',
      base: 'couple-03',
      captionKh: 'ស្រស់ស្អាតក្នុងសម្លៀកបំពាក់អាពាហ៍ពិពាហ៍បុរាណខ្មែរ',
      captionEn: 'Grace and devotion in traditional Khmer attire',
    },
    {
      id: 'p04',
      base: 'couple-04',
      captionKh: 'អនុស្សាវរីយ៍ដ៏មានន័យនៅប្រាសាទអង្គរវត្ត',
      captionEn: 'A timeless memory before Angkor Wat',
    },
    {
      id: 'p05',
      base: 'couple-05',
      captionKh: 'ជិះទូកនាគទន្ទឹមគ្នាលើផ្ទៃទឹកដ៏ស្ងប់ស្ងាត់',
      captionEn: 'Side by side on a serene royal boat ride',
    },
    {
      id: 'p06',
      base: 'couple-06',
      captionKh: 'ពន្លឺព្រឹកដ៏ភ្លឺថ្លាក្រោមម្លប់ប្រាសាទបុរាណ',
      captionEn: 'Golden morning light among ancient stones',
    },
    {
      id: 'p07',
      base: 'couple-07',
      captionKh: 'មើលថ្ងៃលិចក្នុងឱបដ៏កក់ក្ដៅ',
      captionEn: 'Held close beneath the warm evening glow',
    },
    {
      id: 'p08',
      base: 'couple-08',
      captionKh: 'ដើរលេងយឺតៗក្នុងសួនប្រាសាទជាមួយគ្នា',
      captionEn: 'A quiet walk hand in hand through the gardens',
    },
    {
      id: 'p09',
      base: 'couple-09',
      captionKh: 'ពេលល្ងាចដ៏រ៉ូមែនទិកនៅទឹកដីអង្គរ',
      captionEn: 'An unforgettable dusk in Siem Reap',
    },
    {
      id: 'p10',
      base: 'couple-10',
      captionKh: 'ពាក្យសន្យាសម្រាប់ជំពូកថ្មីនៃជីវិតគ្រួសារ',
      captionEn: 'A lifelong promise under soft afternoon light',
    },
  ],

  music: {
    volume: 0.3,
    tracks: [
      {
        id: 'stay-with-me',
        titleKh: 'Stay With Me — ធុល សុភិទិ',
        titleEn: 'Stay With Me — Thol Sophitti',
        src: '/audio/stay-with-me.mp3',
      },
      {
        id: 'preah-thong',
        titleKh: 'ព្រះថោងតោងស្បៃនាងនាគ',
        titleEn: 'Preah Thong Neang Neak',
        src: '/audio/preah-thong.mp3',
      },
    ],
  },

  giftQr: {
    enabled: true,
    buttonKh: 'ចំណងដៃអាពាហ៍ពិពាហ៍ · KHQR',
    buttonEn: 'Send Wedding Blessing (KHQR)',
    modalTitleKh: 'ចំណងដៃសិរីមង្គលអាពាហ៍ពិពាហ៍',
    modalSubtitleKh: 'សូមអរគុណចំពោះទឹកចិត្ត និងពរជ័យដ៏ថ្លៃថ្លារបស់លោកអ្នក',
    accounts: [
      {
        id: 'usd',
        currency: 'USD ($)',
        bankName: 'ABA Bank · KHQR',
        accountName: 'SOK VISAL & CHAN SOPHEA',
        accountNumber: '002 889 207',
        qrCodeValue: '00020101021129450016abaakhppxxx@abaa01090028892070208ABA Bank5204599953038405802KH5923SOK VISAL & CHAN SOPHEA6010Phnom Penh6304A1B2',
      },
      {
        id: 'khr',
        currency: 'KHR (៛)',
        bankName: 'ABA Bank · KHQR',
        accountName: 'SOK VISAL & CHAN SOPHEA',
        accountNumber: '002 889 215',
        qrCodeValue: '00020101021129450016abaakhppxxx@abaa01090028892150208ABA Bank5204599953031165802KH5923SOK VISAL & CHAN SOPHEA6010Phnom Penh6304C3D4',
      },
    ],
  },

  closing: {
    kickerEn: 'With Deepest Gratitude',
    headingKh: 'សូមថ្លែងអំណរគុណ',
    gratitudeKh: 'វត្តមានរបស់ភ្ញៀវគ្រប់រូប ជាកិត្តិយសរបស់គ្រួសារយើងខ្ញុំទាំងមូល។',
    blessingKh: 'សូមគោរពជូនពរ ភ្ញៀវកិត្តិយសទាំងអស់ សូមប្រកបដោយពុទ្ធពរទាំងបួនប្រការគឺ អាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ។',
  },

  monogram: {
    initials: ['V', 'S'],
    taglineEn: 'Est. 20 · 02 · 2027',
  },

  dressCode: {
    titleKh: 'សម្លៀកបំពាក់ភ្ញៀវកិត្តិយស',
    titleEn: 'Attire & Silk Palette',
    noteKh: 'សូមអញ្ជើញស្លៀកសម្លៀកបំពាក់ប្រពៃណីខ្មែរ ឬឈុតផ្លូវការតាមពណ៌សិរីមង្គលខាងក្រោម',
    swatches: [
      { id: 'gold', nameKh: 'ពណ៌មាស', nameEn: 'Champagne Gold', hex: '#C6A24C' },
      { id: 'ivory', nameKh: 'ពណ៌ភ្លុកដំរី', nameEn: 'Ivory Silk', hex: '#EFE6D4' },
      { id: 'burgundy', nameKh: 'ក្រហមឈាមជ្រូក', nameEn: 'Royal Burgundy', hex: '#7C2338' },
      { id: 'emerald', nameKh: 'បៃតងមរកត', nameEn: 'Angkor Emerald', hex: '#1F5648' },
    ],
  },

  loveStory: [
    {
      id: 'chapter-1',
      yearKh: '២០២៣',
      chapterEn: 'Chapter I · First Glance',
      titleKh: 'ចំណុចចាប់ផ្ដើមនៃនិស្ស័យ',
      bodyKh: 'រឿងរ៉ាវដ៏ស្រស់ស្អាតបំផុតក្នុងជីវិត បានចាប់ផ្ដើមពីស្នាមញញឹមដ៏កក់ក្ដៅ និងការយល់ចិត្តគ្នាតាំងពីថ្ងៃដំបូង។',
      bodyEn: 'The most beautiful chapter of our lives began with a quiet smile and effortless understanding.',
      photoBase: 'couple-06',
    },
    {
      id: 'chapter-2',
      yearKh: '២០២៥',
      chapterEn: 'Chapter II · The Promise',
      titleKh: 'ពាក្យសន្យាក្រោមម្លប់អង្គរ',
      bodyKh: 'ទោះឆ្លងកាត់ថ្ងៃរីករាយ ឬឧបសគ្គ យើងបានសន្យាថានឹងកាន់ដៃគ្នាដើរទន្ទឹមគ្នាជារៀងរហូត។',
      bodyEn: 'Through every season, we promised to walk side by side with devotion and grace.',
      photoBase: 'couple-04',
    },
    {
      id: 'chapter-3',
      yearKh: '២០២៧',
      chapterEn: 'Chapter III · Forever Begins',
      titleKh: 'ថ្ងៃសិរីមង្គលអាពាហ៍ពិពាហ៍',
      bodyKh: 'ក្រោមពរជ័យដ៏ឧត្តុង្គឧត្តមពីមាតាបិតា និងភ្ញៀវកិត្តិយសទាំងអស់ យើងខ្ញុំសូមបើកទំព័រជីវិតគ្រួសារថ្មី។',
      bodyEn: 'Blessed by our families and dearest guests, we joyfully begin our lifelong union.',
      photoBase: 'couple-02',
    },
  ],

  initialWishes: [
    {
      id: 'w-1',
      author: 'លោក សុខ ចាន់ថុន និងភរិយា',
      message: 'សូមជូនពរគូស្វាមីភរិយាថ្មី ប្រកបដោយសុភមង្គល ស្រឡាញ់គ្នាដល់ចាស់កោងខ្នង និងជោគជ័យគ្រប់ភារកិច្ច។',
      createdAt: '២០២៧',
    },
    {
      id: 'w-2',
      author: 'អ្នកនាង ចាន់ ម៉ាលីស',
      message: 'អបអរសាទរថ្ងៃមង្គល! ជូនពរអ្នកទាំងពីរមានសំណាងល្អ វិបុលសុខ និងស្នាមញញឹមជារៀងរហូត 💍✨',
      createdAt: '២០២៧',
    },
  ],

  studio: {
    label: 'Powered by LurnLurn Cambodia',
    url: 'https://lurnlurn.com',
    logo: '/images/lurnlurn-logo.webp',
  },
};

export default INVITATION_CONFIG;