'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { weddingConfig } from '@/lib/config'

export default function GallerySection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (!lightbox) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % weddingConfig.gallery.length)
      if (e.key === 'ArrowLeft') setLightbox((i) => (i - 1 + weddingConfig.gallery.length) % weddingConfig.gallery.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox])

  const gridLayout = [
    'col-span-2 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-2 row-span-1',
  ]

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{
        background: 'linear-gradient(180deg, #fdf6ec 0%, #faebd7 50%, #fdf6ec 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s ease',
          }}
        >
          <p className="font-sans text-gold-600 tracking-[0.4em] text-xs uppercase mb-3">Foto</p>
          <h2 className="font-display text-4xl md:text-5xl text-chocolate font-light mb-4">
            Galeri <em className="font-script text-gold-600">Prewedding</em>
          </h2>
          <div className="ornament-line max-w-xs mx-auto">
            <span className="text-gold-400 text-sm">✦</span>
          </div>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-3 grid-rows-3 gap-3 md:gap-4 h-[600px] md:h-[700px]">
          {weddingConfig.gallery.map((photo, i) => (
            <div
              key={i}
              className={`gallery-item relative overflow-hidden rounded-2xl cursor-pointer shadow-md ${gridLayout[i] || ''}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'scale(1)' : 'scale(0.9)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
              }}
              onClick={() => setLightbox(i)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                unoptimized
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-espresso/0 hover:bg-espresso/20 transition-all duration-300 flex items-center justify-center">
                <span className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity">🔍</span>
              </div>
              {/* Gold border on hover */}
              <div className="absolute inset-0 border-2 border-gold-400/0 hover:border-gold-400/60 rounded-2xl transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-espresso/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close btn */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + weddingConfig.gallery.length) % weddingConfig.gallery.length) }}
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-3xl h-[80vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={weddingConfig.gallery[lightbox].src}
              alt={weddingConfig.gallery[lightbox].alt}
              fill
              className="object-contain"
              unoptimized
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10"
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % weddingConfig.gallery.length) }}
          >
            ›
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {weddingConfig.gallery.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setLightbox(i) }}
                className={`w-2 h-2 rounded-full transition-all ${i === lightbox ? 'bg-gold-400 w-6' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}