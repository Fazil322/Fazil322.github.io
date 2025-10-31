'use client'

import { useState, useEffect } from 'react'
import { X, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Announcement {
  id: string
  title: string
  content: string
  type: 'info' | 'warning' | 'urgent'
}

export function AnnouncementBanner() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Fetch announcements from API
    // For now, using dummy data
    setAnnouncements([
      {
        id: '1',
        title: 'Selamat Datang!',
        content: 'Website resmi OSIS SMK LPPMRI 2 Kedungreja telah diluncurkan.',
        type: 'info',
      },
    ])
  }, [])

  useEffect(() => {
    if (announcements.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [announcements.length])

  if (!isVisible || announcements.length === 0) return null

  const current = announcements[currentIndex]

  const getIcon = () => {
    switch (current.type) {
      case 'urgent':
        return <AlertCircle className="w-5 h-5" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />
      default:
        return <Info className="w-5 h-5" />
    }
  }

  const getColors = () => {
    switch (current.type) {
      case 'urgent':
        return 'bg-red-500 text-white'
      case 'warning':
        return 'bg-yellow-500 text-gray-900'
      default:
        return 'bg-blue-500 text-white'
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className={`${getColors()} relative overflow-hidden`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              {getIcon()}
              <div className="flex-1">
                <p className="font-semibold">{current.title}</p>
                <p className="text-sm opacity-90">{current.content}</p>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
              aria-label="Close announcement"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress indicator for multiple announcements */}
        {announcements.length > 1 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <motion.div
              className="h-full bg-white"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 5, ease: 'linear' }}
              key={currentIndex}
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
