'use client'

import { Leaf, Zap, Heart } from 'lucide-react'

export function About() {
  const features = [
    {
      icon: Leaf,
      title: 'Bahan Lokal Premium',
      description: 'Kami hanya menggunakan biji kopi pilihan dari petani lokal terbaik di seluruh nusantara.',
    },
    {
      icon: Zap,
      title: 'Proses Roasting Sempurna',
      description: 'Setiap batch dipanggang dengan presisi tinggi untuk menghasilkan rasa optimal dan konsisten.',
    },
    {
      icon: Heart,
      title: 'Diproduksi dengan Cinta',
      description: 'Kami percaya setiap cangkir kopi adalah ekspresi dedikasi kami terhadap kualitas.',
    },
  ]

  return (
    <section id="tentang" className="py-16 sm:py-20 lg:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Tentang Kopi Nusantara
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-foreground/80 text-pretty">
            Kami adalah UMKM kuliner yang berkomitmen menghadirkan pengalaman kopi terbaik dengan menampilkan kualitas kopi lokal Indonesia.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="fade-in rounded-xl border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
