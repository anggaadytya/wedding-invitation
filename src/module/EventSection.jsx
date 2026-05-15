'use client'
import { useEffect, useRef, useState } from 'react'
import { weddingConfig } from '@/lib/config'

function EventCard({ type, data, delay, icon }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-gold-200/60 flex flex-col">
      {/* Card Header */}
      <div
        className="relative px-8 py-8 text-center"
        style={{
          background: 'linear-gradient(135deg, #3d1c02 0%, #5c2e07 100%)',
        }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(240,188,94,0.8) 1px, transparent 0)`,
            backgroundSize: '30px 30px',
          }}
        />
        <span className="text-4xl mb-3 block relative z-10">{icon}</span>
        <h3 className="font-display text-3xl text-white font-light relative z-10">{type}</h3>
        <div className="flex items-center justify-center gap-2 mt-2 relative z-10">
          <div className="h-px w-10 bg-gold-400/60" />
          <span className="text-gold-300 text-xs">✦</span>
          <div className="h-px w-10 bg-gold-400/60" />
        </div>
      </div>

      {/* Card Body */}
      <div className="px-8 py-8 flex flex-col gap-5 flex-1">
        {/* Date */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0 border border-gold-300/50">
            <span className="text-lg">📅</span>
          </div>
          <div>
            <p className="font-sans text-xs text-gold-600 tracking-widest uppercase mb-1">Tanggal</p>
            <p className="font-body text-chocolate text-base">{data.date}</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0 border border-gold-300/50">
            <span className="text-lg">⏰</span>
          </div>
          <div>
            <p className="font-sans text-xs text-gold-600 tracking-widest uppercase mb-1">Waktu</p>
            <p className="font-body text-chocolate text-base">{data.time}</p>
          </div>
        </div>

        {/* Venue */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0 border border-gold-300/50">
            <span className="text-lg">🏛️</span>
          </div>
          <div>
            <p className="font-sans text-xs text-gold-600 tracking-widest uppercase mb-1">Tempat</p>
            <p className="font-body text-chocolate text-base font-medium">{data.venue}</p>
            <p className="font-body text-chocolate/60 text-sm mt-1">{data.address}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />

        {/* Maps embed */}
        <div className="rounded-2xl overflow-hidden maps-frame shadow-md">
          <iframe
            src={data.mapsEmbed}
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Peta ${type}`}
          />
        </div>

        {/* Open maps button */}
        <a
          href={data.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold text-espresso font-sans text-xs tracking-widest uppercase py-3 px-6 rounded-full text-center flex items-center justify-center gap-2 mt-auto"
        >
          <span>📍</span>
          <span>Buka Google Maps</span>
        </a>
      </div>
    </div>
  )
}

export default function EventSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6 bg-cream section-bg-floral">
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
          <p className="font-sans text-gold-600 tracking-[0.4em] text-xs uppercase mb-3">Jadwal Acara</p>
          <h2 className="font-display text-4xl md:text-5xl text-chocolate font-light mb-4">
            Akad & <em className="font-script text-gold-600">Resepsi</em>
          </h2>
          <div className="ornament-line max-w-xs mx-auto">
            <span className="text-gold-400 text-sm">✦</span>
          </div>
          <p className="font-body italic text-chocolate/60 text-base mt-6 max-w-md mx-auto">
            Merupakan suatu kehormatan dan kebahagiaan apabila Bapak/Ibu/Saudara/i berkenan hadir.
          </p>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(60px)',
              transition: 'all 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          >
            <EventCard
              type="Akad Nikah"
              data={weddingConfig.akad}
              icon="🕌"
            />
          </div>

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(60px)',
              transition: 'all 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            <EventCard
              type="Resepsi"
              data={weddingConfig.resepsi}
              icon="🥂"
            />
          </div>
        </div>
      </div>
    </section>
  )
}