export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const WEDDING_DATA = {
  monogram: 'C & Y',
  heroKicker: 'THE WEDDING CELEBRATION OF',
  coupleShortName: 'Cahya & Yusuf',
  targetDateIsoWib: '2027-01-03T08:00:00+07:00',
  saveTheDateDisplay: 'MINGGU, 03 JANUARI 2027',
  basmalahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  openingGreeting:
    "“Assalamu'alaikum Warahmatullahi Wabarakatuh.\nDengan memohon rahmat dan ridho Allah Subhanahuwa Ta'ala,\nkami bermaksud menyelenggarakan pernikahan putra-putri kami.”",
  verseRef: 'QS. Ar-Rum: 21',
  coupleSectionTitle: 'The Happy Couple',
  coupleSectionLead:
    'Dengan penuh rasa syukur dan memohon ridha Allah SWT, kami mengharapkan berkah atas ikrar suci pernikahan kami berdua:',
  bride: {
    name: 'Nor Nabilla Muhammad',
    childLabel: 'Putri Tercinta Dari',
    parents: 'Bapak Muhammad Suwafiq & Ibu Zuliatun',
    quote:
      '“Doa di balik setiap doa tulus, selalu ada harapan untuk melangkah bersama dalam jalan kebaikan.”',
    instagramHandle: '@nabilacahyaaa',
    instagramUrl: 'https://www.instagram.com/nabilacahyaaa/',
    photo: '/assets/wedding/img_121_1268x1450.png',
  },
  groom: {
    name: 'M Yusuf Effendi',
    childLabel: 'Putra Tercinta Dari',
    parents: 'Bapak Yazid & Ibu Tasmonah',
    quote:
      '“Memimpin dengan kasih, melindungi dengan kesabaran, dan mencintai dalam ketaatan pada-Nya.”',
    instagramHandle: '@yusuf.effendi24',
    instagramUrl: 'https://www.instagram.com/yusuf.effendi24/',
    photo: '/assets/wedding/img_53_1067x1600.png',
  },
  celebration: {
    title: 'The Celebration',
    akad: {
      label: 'AKAD NIKAH',
      date: 'Minggu, 03 Jan 2027',
      time: '08:00 - 09:00 WIB',
    },
    resepsi: {
      label: 'RESEPSI',
      date: 'Minggu, 03 Jan 2027',
      time: '09:00 - 12:00 WIB',
    },
    venueName: 'PRIMA Hall (Depan Aola Coffee)',
    venueAddressLine1: 'Jl. Raya Daendles, RT.01/RW09, Kandangsemangkon,',
    venueAddressLine2: 'Kec. Paciran, Kab. Lamongan, Jawa Timur',
    fullAddress:
      'PRIMA Hall (Depan Aola Coffee), Jl. Raya Daendles, RT.01/RW09, Kandangsemangkon, Kec. Paciran, Kab. Lamongan, Jawa Timur',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=PRIMA+Hall+Kandangsemangkon+Paciran+Lamongan+Jawa+Timur',
  },
  rsvp: {
    title: 'ATTENDANCE',
    lead: 'Mohon konfirmasi kehadiran Anda sebelum',
    deadline: '28 Desember 2026',
    buttonLabel: 'KONFIRMASI KEHADIRAN',
  },
  assets: {
    heroPhoto: '/assets/wedding/img_117_744x496.png',
    floralOrnament: '/assets/wedding/img_113_1508x1508.png',
    venueBuilding: '/assets/wedding/img_131_689x362.png',
    momentBgPhoto: '/assets/wedding/img_103_360x491.png',
  },
  gallery: {
    heroWide: {
      id: 'moment-1',
      src: '/assets/wedding/img_45_1326x884.png',
      alt: 'Cahya & Yusuf berjalan berpegangan tangan di tepi pantai',
      caption: 'Langkah bersama di tepi pantai',
    },
    leftCol: [
      {
        id: 'moment-2',
        src: '/assets/wedding/img_93_2668x4000.png',
        alt: 'Cahya dalam gaun putih dan Yusuf dalam setelan jas di dekat jendela',
        caption: 'Dalam balutan busana suci',
      },
      {
        id: 'moment-5',
        src: '/assets/wedding/img_17_2000x1333.png',
        alt: 'Yusuf merapikan dasi di dekat jendela',
        caption: 'Menanti hari bahagia',
      },
      {
        id: 'moment-7',
        src: '/assets/wedding/img_9_1800x1202.png',
        alt: 'Cahya berdiri di dekat tirai putih',
        caption: 'Anggun dalam doa',
      },
    ],
    rightCol: [
      {
        id: 'moment-3',
        src: '/assets/wedding/img_37_1280x720.png',
        alt: 'Pasangan berlari ceria di pantai dengan busana putih',
        caption: 'Tawa dan kebahagiaan',
      },
      {
        id: 'moment-4',
        src: '/assets/wedding/img_29_900x599.png',
        alt: 'Potret senyum mempelai wanita dengan veil pengantin',
        caption: 'Senyum ketulusan',
      },
      {
        id: 'moment-6',
        src: '/assets/wedding/img_77_1366x2048.png',
        alt: 'Pasangan berdiri di tangga klasik dengan buket bunga',
        caption: 'Ikrar suci selamanya',
      },
    ],
  },
  gift: {
    title: 'WEDDING GIFT',
    subtitle: 'Tanda Kasih',
    description:
      'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkan hadiah melalui:',
    accounts: [
      {
        id: 'bca',
        bankName: 'Bank BCA',
        accountNumber: '1234567890',
        displayNumber: '1234 5678 90',
        accountHolder: 'Nor Nabilla Muhammad',
      },
      {
        id: 'mandiri',
        bankName: 'Bank Mandiri',
        accountNumber: '0987654321',
        displayNumber: '0987 6543 21',
        accountHolder: 'M Yusuf Effendi',
      },
    ],
    physicalGift: {
      recipient: 'Cahya & Yusuf',
      phone: '0812-3456-7890',
      address:
        'Jl. Raya Daendles, RT.01/RW09, Kandangsemangkon, Kec. Paciran, Kab. Lamongan, Jawa Timur 62264',
    },
  },
  closingMessage:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.',
} as const;
