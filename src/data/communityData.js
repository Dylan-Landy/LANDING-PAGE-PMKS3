import heroGrassImg from '../assets/hero-grass.jpg'
import fellowshipImg from '../assets/herosection.jpg'
import worshipImg from '../assets/activity-worship.jpg'
import bibleStudyImg from '../assets/activity-KTB.jpg'
import retreatImg from '../assets/activity-retreat.JPG'
import retreatImg2 from '../assets/activity-retreat2.JPG'
import movieNightImg from '../assets/activity-movie-night.jpg'
import leadershipImg from '../assets/activity-leadership.jpg'
import gatheringImg from '../assets/activity-gathering.jpg'
import creativeImg from '../assets/activity-creative.jpg'
import communityStoryImg from '../assets/community-story.jpg'

export const INSTAGRAM_HANDLE = '@pmk.salatiga'
export const INSTAGRAM_URL = 'https://www.instagram.com/pmk.salatiga/'

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#activities' },
  { label: 'Moments', href: '#moments' },
  { label: 'Contact / Join Us', href: '#join' },
]

export const HERO_MEDIA = {
  image: fellowshipImg,
  alt: 'Ilustrasi mahasiswa tersenyum dan bercengkerama hangat bersama teman komunitas',
}

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Membangun relasi',
    description:
      'Menghadirkan perjumpaan yang tulus antar-mahasiswa di Salatiga—dari percakapan santai hingga persahabatan yang saling menguatkan.',
  },
  {
    number: '02',
    title: 'Bertumbuh dalam iman',
    description:
      'Menyediakan ruang untuk mengenal firman Tuhan lebih dalam, belajar bersama, dan merenungkan iman dalam keseharian mahasiswa.',
  },
  {
    number: '03',
    title: 'Saling mendukung',
    description:
      'Menjadi keluarga di perantauan maupun di kota sendiri—tempat berbagi cerita, doa, dan kepedulian di tengah dinamika perkuliahan.',
  },
  {
    number: '04',
    title: 'Mengembangkan potensi',
    description:
      'Mendorong setiap mahasiswa menemukan dan mengasah talenta, kepemimpinan, serta karya kreatifnya bersama komunitas.',
  },
  {
    number: '05',
    title: 'Melayani dan menjadi berkat',
    description:
      'Menghidupi kasih Kristus melalui langkah nyata yang berdampak, baik di lingkungan komunitas maupun di mana pun kita berada.',
  },
]

export const ACTIVITIES_LIST = [
  {
    id: 'fellowship',
    title: 'Fellowship',
    category: 'Kebersamaan',
    accent: '#FFE28A',
    tint: '#FFFDF5',
    description:
      'Momen berkumpul yang hangat dan akrab untuk saling mengenal, bertukar cerita, dan membangun persahabatan di luar rutinitas kuliah.',
    image: retreatImg,
    alt: 'Ilustrasi sahabat berjalan bersama di taman hijau saat sore yang cerah',
    layout: 'feature-left',
  },
  {
    id: 'worship-prayer',
    title: 'Worship & Prayer',
    category: 'Ibadah & Doa',
    accent: '#C9B8E8',
    tint: '#F9F7FD',
    description:
      'Ruang teduh untuk memuji Tuhan bersama, berdoa satu bagi yang lain, dan memperbarui langkah iman di tengah kesibukan studi.',
    image: worshipImg,
    alt: 'Sesi pujian akustik dan doa dalam suasana hangat',
    layout: 'feature-right',
  },
  {
    id: 'bible-study',
    title: 'Kelompok Tumbuh Kersama',
    category: 'Pendalaman Iman',
    accent: '#A8CFA5',
    tint: '#FFFFFF',
    description:
      'Diskusi kelompok kecil yang terbuka dan reflektif untuk menggali firman Tuhan serta relevansinya bagi kehidupan mahasiswa masa kini.',
    image: bibleStudyImg,
    alt: 'Alkitab terbuka, catatan, dan secangkir kopi di meja kayu',
    layout: 'duo-wide',
  },
  {
    id: 'retreat',
    title: 'Retreat',
    category: 'Pembinaan & Alam',
    accent: '#76B77A',
    tint: '#F3F9F3',
    description:
      'Perjalanan sejenak menjauh dari hiruk-pikuk jadwal kuliah untuk memulihkan hati, memperdalam iman, dan mempererat ikatan komunitas.',
    image: retreatImg2,
    alt: 'Sahabat berdiri berdampingan memandang perbukitan hijau yang sejuk',
    layout: 'duo-tall',
  },
  {
    id: 'movie-night',
    title: 'Movie Night',
    category: 'Santai & Refleksi',
    accent: '#F5A69A',
    tint: '#FFF9F8',
    description:
      'Malam kebersamaan menonton film pilihan bersama teman-teman komunitas, dilanjutkan obrolan hangat tentang nilai dan makna hidup.',
    image: movieNightImg,
    alt: 'Suasana nonton bersama di ruang terbuka dengan lampu temaram',
    layout: 'feature-left',
  },
  {
    id: 'leadership-development',
    title: 'Leadership & Personal Development',
    category: 'Pengembangan Diri',
    accent: '#A9D9F2',
    tint: '#F4FAFE',
    description:
      'Ruang belajar kepemimpinan yang melayani, kolaborasi tim, dan pertumbuhan karakter agar siap berkontribusi di masyarakat.',
    image: leadershipImg,
    alt: 'Sekelompok mahasiswa berdiskusi kolaboratif di sekitar meja kerja',
    layout: 'feature-right',
  },
  {
    id: 'community-gathering',
    title: 'Community Gathering',
    category: 'Perjumpaan Terbuka',
    accent: '#FFE28A',
    tint: '#FFFDF5',
    description:
      'Pertemuan terbuka bagi mahasiswa baru maupun lama untuk merasakan langsung atmosfer komunitas yang ramah, inklusif, dan penuh sukacita.',
    image: gatheringImg,
    alt: 'Kebersamaan sekelompok anak muda di padang rumput terbuka',
    layout: 'duo-wide',
  },
  {
    id: 'creative-activities',
    title: 'Creative Activities',
    category: 'Musik & Media',
    accent: '#A9D9F2',
    tint: '#FFFFFF',
    description:
      'Wadah ekspresi melalui musik, dokumentasi visual, dan karya kreatif lainnya sebagai bentuk ucapan syukur dan pelayanan bersama.',
    image: creativeImg,
    alt: 'Aktivitas musik dan perekaman visual kreatif dengan gitar akustik dan kamera',
    layout: 'duo-tall',
  },
]

export const COMMUNITY_STORY = {
  image: communityStoryImg,
  alt: 'Ilustrasi sahabat berjalan bersama di antara pepohonan saat senja keemasan',
}

export const GALLERY_MOMENTS = [
  {
    id: 'moment-fellowship',
    title: 'Ruang Perjumpaan & Tawa Bersama',
    category: 'Fellowship',
    image: fellowshipImg,
    alt: 'Ilustrasi suasana perbincangan hangat mahasiswa',
    tileClass: 'gallery__tile--tall-left',
  },
  {
    id: 'moment-gathering',
    title: 'Kebersamaan di Alam Terbuka',
    category: 'Community Gathering',
    image: heroGrassImg,
    alt: 'Ilustrasi mahasiswa berkumpul santai di taman hijau',
    tileClass: 'gallery__tile--wide-top',
  },
  {
    id: 'moment-worship',
    title: 'Pujian Akustik & Doa',
    category: 'Worship & Prayer',
    image: worshipImg,
    alt: 'Ilustrasi suasana pujian akustik',
    tileClass: 'gallery__tile--square-right',
  },
  {
    id: 'moment-bible',
    title: 'Berakar dalam Firman',
    category: 'Bible Study',
    image: bibleStudyImg,
    alt: 'Ilustrasi meja pendalaman Alkitab dan kopi',
    tileClass: 'gallery__tile--mid-center',
  },
  {
    id: 'moment-retreat',
    title: 'Menyegarkan Hati di Perbukitan',
    category: 'Retreat',
    image: retreatImg,
    alt: 'Ilustrasi suasana retreat memandang perbukitan hijau',
    tileClass: 'gallery__tile--wide-bottom',
  },
  {
    id: 'moment-movie',
    title: 'Malam Film & Diskusi Hangat',
    category: 'Movie Night',
    image: movieNightImg,
    alt: 'Ilustrasi malam pemutaran film bersama komunitas',
    tileClass: 'gallery__tile--bottom-left',
  },
]

/**
 * Placeholder agenda templates — update this array once official dates & details are confirmed.
 * Do not present unconfirmed placeholder dates as real live events.
 */
export const EVENT_PLACEHOLDERS = [
  {
    id: 'event-slot-1',
    status: 'Placeholder Agenda',
    date: 'Jadwal Akan Diumumkan',
    title: 'Persekutuan & Worship Gathering',
    description:
      'Slot informasi untuk jadwal ibadah rutin atau persekutuan mahasiswa mendatang. Pantau pembaruan tanggal dan lokasi resmi melalui Instagram @pmk.salatiga.',
    image: worshipImg,
    alt: 'Ilustrasi suasana pujian dan persekutuan komunitas',
    href: INSTAGRAM_URL,
    ctaLabel: 'Cek Info di Instagram',
  },
  {
    id: 'event-slot-2',
    status: 'Placeholder Agenda',
    date: 'Jadwal Akan Diumumkan',
    title: 'Kelompok Kecil & Bible Study',
    description:
      'Slot informasi untuk sesi diskusi kelompok dan pendalaman iman. Detail waktu, topik, dan tautan pendaftaran akan diperbarui ketika jadwal tersedia.',
    image: bibleStudyImg,
    alt: 'Ilustrasi meja belajar Alkitab bersama',
    href: INSTAGRAM_URL,
    ctaLabel: 'Tanya via @pmk.salatiga',
  },
  {
    id: 'event-slot-3',
    status: 'Placeholder Agenda',
    date: 'Jadwal Akan Diumumkan',
    title: 'Fellowship & Movie Night Komunitas',
    description:
      'Slot informasi untuk kegiatan kebersamaan, malam film, atau pengembangan diri bersama mahasiswa Kristen di Salatiga.',
    image: movieNightImg,
    alt: 'Ilustrasi malam kebersamaan menonton film',
    href: INSTAGRAM_URL,
    ctaLabel: 'Ikuti Pengumuman',
  },
]
