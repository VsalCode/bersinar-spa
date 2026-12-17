/*
 * Semua teks situs ada di sini supaya mudah diubah.
 * Gaya bahasa (Brand Guideline hlm. 2): sopan, bersahabat, kalimat pendek,
 * tanpa jargon, tanpa janji medis seperti "menyembuhkan".
 *
 * TODO sebelum tayang: isi nomor WhatsApp dan jam operasional resmi.
 */

export const contact = {
  whatsapp: '6280000000000', // TODO: nomor WhatsApp resmi (format 62…)
  whatsappDisplay: '+62 800-0000-0000', // TODO
  instagram: 'bersinar_spa',
  instagramUrl: 'https://www.instagram.com/bersinar_spa/',
  hours: 'Setiap hari, 08.00–22.00', // TODO
  area: 'Melayani Panggilan Ke Tempat Anda Area Jabodetabek',
}

export const waLink = (text = 'Halo Bersinar SPA, saya ingin memesan perawatan.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
]

export const hero = {
  word: 'Bersinar',
  lead: 'Perawatan setara spa premium, kini hadir di rumah Anda. Terapis kami tiba tepat waktu, Anda cukup bersantai.',
  tagline: 'A Light of Beauty, Care & Wellbeing',
  image: '/images/room.png',
}

/* Foto suasana (Brand Guideline hlm. 7: cahaya hangat, tangan terapis, handuk, minyak). */
export const gallery = {
  eyebrow: 'Suasana',
  title: 'Ketenangan yang kami bawa',
  lead: 'Handuk bersih, minyak pilihan, cahaya yang lembut. Kamar Anda berubah menjadi ruang spa.',
  items: [
    { src: '/images/spa-room.png', alt: 'Ranjang pijat dengan handuk, minyak esensial, dan lilin yang menyala', caption: 'Ruang yang tenang' },
    { src: '/images/facilities.png', alt: 'Handuk tergulung, botol minyak, dan lilin di atas meja kayu', caption: 'Perlengkapan lengkap' },
    { src: '/images/massage.png', alt: 'Tangan terapis memijat bahu pelanggan', caption: 'Sentuhan terlatih' },
  ],
}

export const essence = {
  eyebrow: 'Tentang kami',
  title: 'Mewah, namun tetap hangat',
  lead: 'Bersinar dari dalam, pulih di rumah.',
  body: 'Bersinar SPA adalah layanan pijat dan perawatan tubuh panggilan. Anda menerima perawatan setara spa premium tanpa harus keluar rumah, dari terapis yang terlatih dan dapat dipercaya.',
  meaning: {
    image: '/images/massage-2.png',
    imageAlt: 'Terapis menuangkan minyak pijat ke telapak tangan',
    title: 'Arti nama dan lambang',
    body: '“Bersinar” berarti memancarkan cahaya. Kelopak teratai melambangkan ketenangan dan kemurnian. Figur di tengahnya adalah Anda, yang pulih dan bercahaya kembali. Emas mewakili kualitas dan kehangatan.',
  },
  values: ['Tenang', 'Hangat', 'Elegan', 'Profesional', 'Terpercaya'],
}

/*
 * icon: lotus | hands | drop | leaf | mother | family | flame  (lihat components/Icons.jsx)
 * soon: true → ditampilkan dengan label "Segera hadir".
 * Sinar Kantor belum ditampilkan (revisi klien).
 */
export const services = [
  {
    icon: 'hands',
    name: 'Sinar Relax',
    desc: 'Pijat tubuh untuk melepas lelah dan menenangkan pikiran, di tempat Anda sendiri.',
    items: ['Pijat Relaksasi 60 / 90 / 120 menit', 'Pijat + Totok Wajah 90 menit'],
  },
  {
    icon: 'flame',
    name: 'Sinar Hangat',
    desc: 'Pijat dengan kerokan atau bekam, untuk badan yang pegal dan masuk angin.',
    items: ['Pijat + Kerokan', 'Pijat + Bekam'],
    accent: 'herbal',
  },
  {
    icon: 'mother',
    name: 'Sinar Mama',
    desc: 'Pijat yang aman dan nyaman untuk ibu hamil, pascamelahirkan, dan menyusui. Terapis selalu perempuan.',
    items: ['Pijat Ibu Hamil', 'Pijat Paket Pasca Melahirkan', 'Pijat Laktasi'],
    accent: 'blush',
  },
  {
    icon: 'family',
    name: 'Sinar Keluarga',
    desc: 'Pijat untuk bayi, anak, dan orang tua dalam satu kunjungan.',
    items: ['Pijat Bayi / Anak', 'Pijat Ibu + Bayi', 'Paket Ayah – Ibu – Anak'],
    accent: 'blush',
  },
  {
    icon: 'lotus',
    name: 'Sinar Pengantin',
    desc: 'Perawatan persiapan sebelum hari pernikahan.',
    items: ['Paket Pengantin: Pijat + Lulur + Totok Aura + Ratus'],
    soon: true,
  },
]

export const faq = [
  {
    q: 'Bersinar SPA melayani daerah mana?',
    a: ['Untuk sementara ini Bersinar SPA melayani daerah Jabodetabek.'],
  },
  {
    q: 'Apa saja layanan Bersinar SPA?',
    a: ['Saat ini ada 5 layanan:'],
    list: [
      'Sinar Relax: Pijat Relaksasi',
      'Sinar Hangat: Pijat dengan Kerokan / Bekam',
      'Sinar Mama: Pijat Ibu Hamil, Pasca Melahirkan, maupun Laktasi',
      'Sinar Keluarga: Pijat Keluarga (Ayah – Ibu – Anak)',
      'Sinar Pengantin: Pijat Persiapan Sebelum Menikah',
    ],
  },
  {
    q: 'Layanan mana yang cocok untuk saya?',
    a: [
      'Pilih Sinar Relax bila Anda lelah dan ingin bersantai, atau Sinar Hangat bila badan terasa pegal dan masuk angin. Masih ragu? Ceritakan keluhan Anda ke admin, nanti kami bantu pilihkan.',
    ],
  },
  {
    q: 'Apakah bisa untuk bayi, anak, atau lansia?',
    a: ['Tentu saja bisa.'],
  },
  {
    q: 'Bagaimana cara memesan?',
    ordered: true,
    list: [
      'Kirim pesan ke WhatsApp admin dengan menyertakan layanan yang mau dipesan, waktu, serta area.',
      'Admin mengonfirmasi terapis, jadwal, dan total harga.',
      'Setelah pembayaran diterima, terapis siap berangkat ke tempat Anda.',
    ],
  },
  {
    q: 'Bagaimana kalau saya ingin mengubah jadwal atau membatalkan?',
    a: [
      'Hubungi admin untuk reschedule, nanti admin akan menanyakan jadwal pengganti yang Anda inginkan. Perubahan jadwal paling lambat 30 menit setelah pembayaran dilakukan.',
    ],
  },
  {
    q: 'Bagaimana saya tahu terapis yang datang memang dari Bersinar SPA?',
    a: [
      'Admin mengirim identitas terapis sebelum kunjungan, dan terapis membawa ID Card resmi. Bila orang yang datang berbeda, jangan diterima dulu dan segera hubungi admin.',
    ],
  },
  {
    q: 'Bisakah saya memilih terapis?',
    a: [
      'Bisa. Sampaikan ke admin bila Anda ingin terapis tertentu atau terapis yang sama seperti sebelumnya, dan kami sesuaikan dengan jadwalnya. Khusus Sinar Mama, terapisnya selalu perempuan.',
    ],
  },
  {
    q: 'Apakah alamat dan data saya aman?',
    a: ['Alamat Anda hanya kami pakai untuk kunjungan, dan hanya diberikan kepada terapis yang bertugas.'],
  },
  {
    q: 'Apa yang perlu saya siapkan?',
    a: [
      'Cukup ruangan yang tenang dan tempat berbaring yang nyaman. Handuk bersih, minyak, dan perlengkapan lain kami bawa.',
    ],
  },
  {
    q: 'Bagaimana kalau saya kurang puas?',
    a: ['Sampaikan ke admin, dan kami akan segera menindaklanjuti dalam 1 × 24 jam.'],
  },
]

export const steps = [
  { no: '01', title: 'Pilih perawatan', body: 'Lihat layanan kami dan pilih yang paling Anda butuhkan hari ini.' },
  { no: '02', title: 'Atur jadwal', body: 'Kabari kami lewat WhatsApp: waktu, alamat, dan preferensi terapis.' },
  { no: '03', title: 'Terapis datang', body: 'Terapis tiba tepat waktu dengan perlengkapan lengkap. Anda cukup bersantai.' },
]

export const promises = [
  { title: 'Terapis terlatih', body: 'Setiap terapis telah melalui pelatihan dan seleksi kami.' },
  { title: 'Perlengkapan lengkap', body: 'Handuk bersih, minyak, dan herbal kami bawa sendiri.' },
  { title: 'Tepat waktu', body: 'Kami menghargai waktu Anda, dari jadwal hingga selesai.' },
  { title: 'Privasi terjaga', body: 'Perawatan yang tenang dan sopan di ruang pribadi Anda.' },
]
