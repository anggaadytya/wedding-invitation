'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { weddingConfig } from '@/lib/config'

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)
  const slides = weddingConfig.heroSlides

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length)
        setVisible(true)
      }, 800)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-all duration-[1200ms]"
          style={{
            opacity: i === current ? (visible ? 1 : 0) : 0,
            transform: i === current ? 'scale(1)' : 'scale(1.05)',
          }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
            unoptimized
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/30 via-transparent to-espresso/70 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <p
          className="font-sans text-gold-300 tracking-[0.5em] text-xs uppercase mb-6 opacity-90"
          style={{ animation: 'fadeUp 1s ease 0.2s both' }}
        >
          Undangan Pernikahan
        </p>

        <h1
          className="font-script text-7xl md:text-9xl mb-2 drop-shadow-2xl"
          style={{ animation: 'fadeUp 1s ease 0.4s both' }}
        >
          {weddingConfig.groom.name}
        </h1>

        <div
          className="flex items-center gap-4 my-4"
          style={{ animation: 'fadeUp 1s ease 0.6s both' }}
        >
          <div className="h-px w-20 bg-gold-300/60" />
          <span className="text-gold-300 text-3xl animate-heartbeat">♥</span>
          <div className="h-px w-20 bg-gold-300/60" />
        </div>

        <h1
          className="font-script text-7xl md:text-9xl mb-8 drop-shadow-2xl"
          style={{ animation: 'fadeUp 1s ease 0.8s both' }}
        >
          {weddingConfig.bride.name}
        </h1>

        <p
          className="font-body italic text-gold-100 text-lg md:text-xl mb-10 max-w-md opacity-90"
          style={{ animation: 'fadeUp 1s ease 1s both' }}
        >
          "{weddingConfig.akad.date}"
        </p>

        {/* Slide indicators */}
        <div className="flex gap-2" style={{ animation: 'fadeUp 1s ease 1.2s both' }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-500 rounded-full ${
                i === current
                  ? 'w-8 h-2 bg-gold-400'
                  : 'w-2 h-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-white/50 text-xs font-sans tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-400/60 to-transparent" />
      </div>
    </section>
  )
}