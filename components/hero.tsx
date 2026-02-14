'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Left Content */}
          <div className="fade-in space-y-6">
            <div>
              <p className="text-sm font-medium text-accent mb-3 uppercase tracking-wide">
                Kopi Lokal Premium
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
                Nikmati Aroma Kopi <span className="text-primary">Nusantara</span>
              </h1>
            </div>
            <p className="text-lg text-foreground/80 max-w-xl text-pretty">
              Kami menghadirkan kopi lokal terbaik dari berbagai daerah di Indonesia. Dari biji kopi pilihan hingga minuman siap saji, semua diproduksi dengan kualitas premium.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#produk"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-white font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-lg"
              >
                Lihat Produk
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center rounded-lg border-2 border-primary bg-transparent px-8 py-3 text-primary font-medium transition-all hover:bg-primary/10"
              >
                Hubungi Kami
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-80 sm:h-96 lg:h-[500px] overflow-hidden rounded-2xl">
            <Image
              src="/coffee-hero.jpg"
              alt="Premium Kopi Nusantara"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
