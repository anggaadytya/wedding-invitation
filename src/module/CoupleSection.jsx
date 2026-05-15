'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { weddingConfig } from '@/lib/config'

function PortraitCard({ person, side }) {
  return (
    <div className={`flex flex-col items-center ${side === 'right' ? 'md:flex-col-reverse' : ''}`}>
      {/* Frame */}
      <div className="relative mb-6">
        {/* Outer rotating ring */}
        <div
          className="absolute inset-0 rounded-full border-2 border-gold-400/40 animate-spin-slow"
          style={{ inset: '-24px' }}
        />
        {/* Middle ring */}
        <div
          className="absolute rounded-full border border-gold-300/25"
          style={{ inset: '-16px', animation: 'spin 15s linear infinite reverse' }}
        />
        {/* Inner ring */}
        <div
          className="absolute rounded-full border border-dashed border-gold-400/30 animate-spin-slow"
          style={{ inset: '-8px', animationDuration: '25s' }}
        />

        {/* Photo */}
        <div className="relative w-52 h-64 md:w-64 md:h-80 rounded-[40%_60%_60%_40%_/_40%_40%_60%_60%] overflow-hidden border-4 border-gold-400/50 shadow-2xl">
          <Image
            src={person.photo}
            alt={person.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            unoptimized
          />
          {/* Photo overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
        </div>

        {/* Corner gems */}
        {[
          'top-0 left-0',
          'top-0 right-0',
          'bottom-0 left-0',
          'bottom-0 right-0',
        ].map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} w-4 h-4 bg-gold-400 rounded-full shadow-lg border-2 border-gold-200`}
            style={{ transform: 'translate(-25%, -25%)' }}
          />
        ))}
      </div>

      {/* Info */}
      <div className="text-center">
        <div className="inline-block px-4 py-1 border border-gold-400/30 rounded-full mb-3">
          <span className="text-gold-500 text-xs font-sans tracking-widest uppercase">
            {side === 'left' ? 'The Groom' : 'The Bride'}
          </span>
        </div>
        <h3 className="font-script text-4xl md:text-5xl text-chocolate mb-1">{person.name}</h3>
        <p className="font-body text-chocolate/60 text-sm mb-2">{person.fullName}</p>
        <p className="font-body italic text-chocolate/50 text-sm max-w-xs">{person.parents}</p>
      </div>
    </div>
  )
}

export default function CoupleSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6 bg-cream section-bg-floral overflow-hidden">
      {/* Header */}
      <div
        className="text-center mb-16"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 1s ease',
        }}
      >
        <p className="font-sans text-gold-600 tracking-[0.4em] text-xs uppercase mb-3">Pengantin</p>
        <h2 className="font-display text-4xl md:text-5xl text-chocolate font-light mb-4">
          Dua Hati <em className="font-script text-gold-600">Menyatu</em>
        </h2>
        <div className="ornament-line max-w-xs mx-auto">
          <span className="text-gold-400 text-sm">✦</span>
        </div>

        {/* Quran verse */}
        <p className="font-body italic text-chocolate/60 text-base mt-6 max-w-lg mx-auto leading-relaxed">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
          istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram 
          kepadanya..."
        </p>
        <p className="font-sans text-gold-500/70 text-xs mt-2 tracking-wider">QS. Ar-Rum : 21</p>
      </div>

      {/* Couple portraits */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16 md:gap-20">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-60px)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          <PortraitCard person={weddingConfig.groom} side="left" />
        </div>

        {/* Divider */}
        <div
          className="flex flex-col items-center gap-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'all 1.2s ease 0.5s',
          }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-400 to-transparent md:block hidden" />
          <span className="text-gold-400 text-4xl animate-heartbeat">❤</span>
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-400 to-transparent md:block hidden" />
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(60px)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
          }}
        >
          <PortraitCard person={weddingConfig.bride} side="right" />
        </div>
      </div>
    </section>
  )
}