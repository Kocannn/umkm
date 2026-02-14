'use client'

import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Halo, saya ${formData.name}. Email saya ${formData.email}. Pesan: ${formData.message}`
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank')
    setFormData({ name: '', email: '', message: '' })
  }

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Lokasi',
      value: 'Jl. Durian No. 45, Palu, Sulawesi Tengah, Indonesia',
    },
    {
      icon: Phone,
      label: 'Telepon',
      value: '+62 811 2233 4455',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@kopinusantarapalu.com',
    },
  ]

  return (
    <section id="kontak" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 space-y-4 text-center sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Hubungi Kami
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-foreground/80 text-pretty">
            Kami siap melayani pemesanan Anda. Hubungi kami melalui berbagai saluran komunikasi yang tersedia.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-12">
          {/* Contact Info Cards */}
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <div
                key={index}
                className="fade-in rounded-xl border border-border bg-card p-6 text-center transition-all hover:border-primary hover:shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-bold text-foreground">{info.label}</h3>
                <p className="text-foreground/70">{info.value}</p>
              </div>
            )
          })}
        </div>

        {/* Map and Form */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="fade-in rounded-xl overflow-hidden border border-border h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15930.96437044813!2d119.857512!3d-0.891789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d8bdbf7e2e2e2e2%3A0x2e2e2e2e2e2e2e2e!2sPalu%2C%20Kota%20Palu%2C%20Sulawesi%20Tengah!5e0!3m2!1sid!2sid!4v1707900000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Kopi Nusantara di Palu"
            ></iframe>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="fade-in space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Nama
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-foreground/50 transition-colors focus:border-primary focus:outline-none"
                placeholder="Nama Anda"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-foreground/50 transition-colors focus:border-primary focus:outline-none"
                placeholder="Email Anda"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-foreground/50 transition-colors focus:border-primary focus:outline-none resize-none"
                placeholder="Pesan Anda"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Kirim via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
