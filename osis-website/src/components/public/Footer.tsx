import Link from 'next/link'
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="font-bold text-white text-lg">OSIS LPPMRI 2</span>
            </div>
            <p className="text-sm">
              Organisasi Siswa Intra Sekolah SMK LPPMRI 2 Kedungreja - Wadah Aspirasi, Kreativitas, dan Prestasi Siswa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Menu Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/profil" className="hover:text-blue-400 transition-colors">Profil OSIS</Link></li>
              <li><Link href="/proker" className="hover:text-blue-400 transition-colors">Program Kerja</Link></li>
              <li><Link href="/galeri" className="hover:text-blue-400 transition-colors">Galeri</Link></li>
              <li><Link href="/berita" className="hover:text-blue-400 transition-colors">Berita</Link></li>
              <li><Link href="/layanan" className="hover:text-blue-400 transition-colors">Layanan</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4">Layanan</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/layanan/proposal" className="hover:text-blue-400 transition-colors">Pengajuan Proposal</Link></li>
              <li><Link href="/layanan/aspirasi" className="hover:text-blue-400 transition-colors">Kotak Aspirasi</Link></li>
              <li><Link href="/login" className="hover:text-blue-400 transition-colors">Login Siswa</Link></li>
              <li><Link href="/kontak" className="hover:text-blue-400 transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">Kontak</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Jl. Raya Kedungreja, Cilacap, Jawa Tengah</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>0281-1234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>osis@smklppmri2.sch.id</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-3 mt-4">
              <a
                href="https://instagram.com/osis.smklppmri2"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>© {currentYear} OSIS SMK LPPMRI 2 Kedungreja. All rights reserved.</p>
          <p className="mt-2 text-gray-500">
            Built with ❤️ by OSIS Team
          </p>
        </div>
      </div>
    </footer>
  )
}
