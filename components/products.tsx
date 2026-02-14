'use client'

import Image from 'next/image'

interface Product {
  id: number
  name: string
  category: string
  price: string
  description: string
  image: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Biji Kopi Arabika',
    category: 'Biji Kopi',
    price: 'Rp 85.000',
    description: 'Biji kopi arabika premium pilihan dari Gayo Aceh dengan cita rasa kaya dan aromatic.',
    image: '/arabika_kopi.png',
  },
  {
    id: 2,
    name: 'Kopi Bubuk Premium',
    category: 'Kopi Bubuk',
    price: 'Rp 65.000',
    description: 'Kopi bubuk halus hasil grinding sempurna, siap diseduh untuk minuman kopi yang nikmat.',
    image: '/kopi_bubuk_premium.png',
  },
  {
    id: 3,
    name: 'Kopi Susu Instan',
    category: 'Siap Saji',
    price: 'Rp 35.000',
    description: 'Minuman kopi susu siap saji dengan formula tradisional dan cita rasa otentik Indonesia.',
    image: '/kopi_susu_instan.png',
  },
  {
    id: 4,
    name: 'Kopi Black Espresso',
    category: 'Siap Saji',
    price: 'Rp 40.000',
    description: 'Kopi hitam murni dengan rasa bold dan intense, sempurna untuk pecinta kopi sejati.',
    image: '/kopi_black_espresso.png',
  },
]

export function Products() {

  return (
    <section id="produk" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Produk Unggulan Kami
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-foreground/80 text-pretty">
            Pilihan produk kopi terbaik kami, dari biji kopi pilihan hingga minuman siap saji.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="fade-in group rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-primary hover:shadow-lg"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-accent uppercase tracking-wide">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-bold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                </div>

                <p className="text-sm text-foreground/70 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-lg font-bold text-primary">
                    {product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
