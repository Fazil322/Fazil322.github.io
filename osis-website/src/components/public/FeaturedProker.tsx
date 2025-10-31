'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, ArrowRight } from 'lucide-react'
import Link from 'next/link'

// Dummy data - will be replaced with API call
const featuredProkers = [
  {
    id: '1',
    title: 'Pelatihan Kepemimpinan',
    description: 'Program pelatihan untuk mengembangkan jiwa kepemimpinan siswa melalui berbagai kegiatan dan workshop.',
    division: 'Ketua',
    status: 'Sedang Berjalan',
    date: '15 November 2024',
  },
  {
    id: '2',
    title: 'Lomba Seni & Budaya',
    description: 'Kompetisi seni dan budaya antar kelas untuk menggali potensi kreativitas siswa.',
    division: 'Seni & Budaya',
    status: 'Belum Dimulai',
    date: '1 Desember 2024',
  },
  {
    id: '3',
    title: 'Bakti Sosial',
    description: 'Kegiatan bakti sosial ke panti asuhan dan daerah terpencil sebagai wujud kepedulian sosial.',
    division: 'Humas',
    status: 'Sedang Berjalan',
    date: '20 November 2024',
  },
]

export function FeaturedProker() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Program Kerja Unggulan
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Berbagai program kerja yang sedang dan akan dilaksanakan oleh OSIS untuk kemajuan sekolah
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {featuredProkers.map((proker, index) => (
            <motion.div
              key={proker.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{proker.division}</Badge>
                    <Badge className={
                      proker.status === 'Sedang Berjalan' 
                        ? 'bg-blue-500' 
                        : 'bg-gray-500'
                    }>
                      {proker.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold">{proker.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {proker.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    {proker.date}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="w-full group" asChild>
                    <Link href={`/proker/${proker.id}`}>
                      Lihat Detail
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link href="/proker">
              Lihat Semua Program Kerja
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
