export const SITE_CONFIG = {
  name: 'OSIS SMK LPPMRI 2 Kedungreja',
  description: 'Website resmi OSIS SMK LPPMRI 2 Kedungreja',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
}

export const DIVISIONS = [
  'Ketua',
  'Wakil Ketua',
  'Sekretaris',
  'Bendahara',
  'Humas',
  'Keagamaan',
  'Olahraga',
  'Seni & Budaya',
  'Kewirausahaan',
  'Lingkungan Hidup',
] as const

export const PROKER_STATUS = [
  'Belum Dimulai',
  'Sedang Berjalan',
  'Selesai',
  'Tertunda',
] as const

export const SUBMISSION_STATUS = [
  'Baru',
  'Diproses',
  'Diterima',
  'Ditolak',
] as const

export const ARTICLE_CATEGORIES = [
  'berita',
  'artikel',
  'pengumuman',
] as const

export const ANNOUNCEMENT_TYPES = [
  'info',
  'warning',
  'urgent',
] as const
