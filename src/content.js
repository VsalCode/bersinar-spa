/*
 * Semua teks situs ada di sini supaya mudah diubah.
 * Gaya bahasa (Brand Guideline hlm. 2): sopan, bersahabat, kalimat pendek,
 * tanpa jargon, tanpa janji medis seperti "menyembuhkan".
 *
 * TODO sebelum tayang: isi nomor WhatsApp, Instagram, area layanan,
 * serta durasi & harga tiap layanan dengan data resmi.
 */

export const contact = {
  whatsapp: '6280000000000', // TODO: nomor WhatsApp resmi (format 62…)
  whatsappDisplay: '+62 800-0000-0000', // TODO
  instagram: 'bersinarspa', // TODO: akun Instagram resmi
  hours: 'Setiap hari, 08.00–22.00', // TODO
  area: 'Melayani panggilan ke rumah, hotel, dan apartemen', // TODO: kota/area
}

export const waLink = (text = 'Halo Bersinar SPA, saya ingin memesan perawatan.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Tentang', href: '#tentang' },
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

/* icon: lotus | hands | drop | leaf | mother | bolt  (lihat components/Icons.jsx) */
export const services = [
  {
    icon: 'hands',
    name: 'Pijat Relaksasi',
    desc: 'Pijatan lembut untuk melepas lelah dan menenangkan pikiran, di kamar Anda sendiri.',
    meta: '60 / 90 menit', // TODO: durasi resmi
    price: 'Hubungi kami', // TODO: harga resmi
  },
  {
    icon: 'drop',
    name: 'Pijat Aromaterapi',
    desc: 'Minyak esensial pilihan dan sentuhan ritmis untuk tubuh yang terasa ringan kembali.',
    meta: '90 menit',
    price: 'Hubungi kami',
  },
  {
    icon: 'lotus',
    name: 'Perawatan Kulit',
    desc: 'Lulur dan masker tubuh untuk kulit yang terasa halus, segar, dan bercahaya.',
    meta: '90 menit',
    price: 'Hubungi kami',
    accent: 'blush',
  },
  {
    icon: 'mother',
    name: 'Perawatan Ibu',
    desc: 'Pijat yang aman dan nyaman untuk ibu hamil dan ibu pascamelahirkan, oleh terapis berpengalaman.',
    meta: '60 / 90 menit',
    price: 'Hubungi kami',
    accent: 'blush',
  },
  {
    icon: 'leaf',
    name: 'Ritual Herbal',
    desc: 'Kompres dan ramuan herbal Nusantara yang menghangatkan tubuh dan menenangkan.',
    meta: '90 menit',
    price: 'Hubungi kami',
    accent: 'herbal',
  },
  {
    icon: 'bolt',
    name: 'Sinar Fast',
    desc: 'Terapis tiba lebih cepat. Untuk Anda yang ingin dirawat hari ini juga.',
    meta: 'Layanan prioritas',
    price: 'Hubungi kami',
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

export const promo = {
  eyebrow: 'Layanan khusus',
  title: 'Sinar Fast',
  body: 'Terapis tiba lebih cepat.',
  note: 'Pesan sekarang, dirawat hari ini juga.',
}
