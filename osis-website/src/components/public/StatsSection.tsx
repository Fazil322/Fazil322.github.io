'use client'

import { motion } from 'framer-motion'
import { Users, Calendar, Award, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Siswa Aktif',
    color: 'text-blue-600',
  },
  {
    icon: Calendar,
    value: '25+',
    label: 'Program Kerja',
    color: 'text-green-600',
  },
  {
    icon: Award,
    value: '15+',
    label: 'Prestasi',
    color: 'text-yellow-600',
  },
  {
    icon: TrendingUp,
    value: '100%',
    label: 'Partisipasi',
    color: 'text-purple-600',
  },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-gray-800 shadow-lg mb-4 ${stat.color}`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <motion.h3
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5, type: 'spring' }}
                className="text-4xl font-bold text-gray-900 dark:text-white mb-2"
              >
                {stat.value}
              </motion.h3>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
