'use client'

import { Star } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Pengusaha Kafe',
    content: 'Kopi Nusantara menjadi pilihan utama untuk restoran kami. Kualitasnya konsisten dan rasa yang dihasilkan selalu memuaskan pelanggan.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Siti Nur Azizah',
    role: 'Pecinta Kopi',
    content: 'Aroma dan rasa kopi yang luar biasa! Saya sangat senang dengan varietas yang ditawarkan. Pasti akan membeli lagi.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Rudi Hermanto',
    role: 'Barista Profesional',
    content: 'Biji kopi dari Kopi Nusantara memiliki kualitas yang setara dengan kopi internasional. Bangga mendukung produk lokal yang berkualitas.',
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const current = testimonials[currentIndex]

  return (
    <section id="testimoni" className="py-16 sm:py-20 lg:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Testimoni Pelanggan Kami
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-foreground/80 text-pretty">
            Kepuasan pelanggan adalah prioritas utama kami. Dengarkan apa yang mereka katakan.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="mx-auto max-w-2xl">
          <div className="rounded-xl border border-border bg-card p-8 sm:p-12 space-y-6 text-center fade-in">
            {/* Stars */}
            <div className="flex justify-center gap-1">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-lg sm:text-xl text-foreground/80 italic text-pretty">
              "{current.content}"
            </p>

            {/* Author */}
            <div>
              <p className="font-bold text-foreground">{current.name}</p>
              <p className="text-sm text-foreground/60">{current.role}</p>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 pt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary w-6' : 'bg-border w-2'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
