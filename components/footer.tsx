'use client'

import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    produk: [
      { href: '#', label: 'Biji Kopi' },
      { href: '#', label: 'Kopi Bubuk' },
      { href: '#', label: 'Siap Saji' },
    ],
    perusahaan: [
      { href: '#tentang', label: 'Tentang Kami' },
      { href: '#kontak', label: 'Hubungi Kami' },
      { href: '#', label: 'Blog' },
    ],
    legal: [
      { href: '#', label: 'Kebijakan Privasi' },
      { href: '#', label: 'Syarat Layanan' },
      { href: '#', label: 'Cookie' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ]

  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-poppins text-lg font-bold text-primary">
              <Coffee className="h-5 w-5" />
              <span>Kopi Nusantara</span>
            </div>
            <p className="text-sm text-foreground/70">
              UMKM kuliner yang berkomitmen menghadirkan kopi lokal premium dari seluruh nusantara.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-2 text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h4 className="font-bold text-foreground capitalize">
                {category === 'perusahaan' ? 'Perusahaan' : category === 'legal' ? 'Legal' : 'Produk'}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-foreground/70 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground/70">
              © {currentYear} Dwi Candra Andika. Semua hak cipta dilindungi.
            </p>
            <p className="text-sm text-foreground/70">
              Dibuat dengan ❤️ untuk pecinta kopi Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
