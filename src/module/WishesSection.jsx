'use client'
import { useEffect, useRef, useState, useCallback } from 'react'

const ATTENDANCE_OPTIONS = [
  { value: 'hadir', label: '✅ Hadir', color: 'bg-green-100 text-green-800 border-green-300' },
  { value: 'tidak_hadir', label: '❌ Tidak Hadir', color: 'bg-red-100 text-red-800 border-red-300' },
  { value: 'mungkin', label: '🤔 Mungkin', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
]

const ATTENDANCE_BADGE = {
  hadir: 'bg-green-100 text-green-700 border border-green-300',
  tidak_hadir: 'bg-red-100 text-red-700 border border-red-300',
  mungkin: 'bg-yellow-100 text-yellow-700 border border-yellow-300',
}

const ATTENDANCE_LABEL = {
  hadir: '✅ Hadir',
  tidak_hadir: '❌ Tidak Hadir',
  mungkin: '🤔 Mungkin',
}

function WishCard({ wish, index }) {
  return (
    <div
      className="wish-card rounded-2xl p-5 shadow-sm"
      style={{ animation: `fadeUp 0.5s ease ${index * 0.05}s both` }}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-chocolate to-espresso flex items-center justify-center flex-shrink-0 text-gold-300 font-display font-bold text-lg shadow-md">
          {wish.name.slice(0, 1).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-sans font-medium text-chocolate text-sm">{wish.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-sans ${ATTENDANCE_BADGE[wish.attendance] || ''}`}>
              {ATTENDANCE_LABEL[wish.attendance] || wish.attendance}
            </span>
          </div>
          <p className="font-body text-chocolate/70 text-sm leading-relaxed">{wish.message}</p>
          <p className="font-sans text-chocolate/40 text-xs mt-2">
            {new Date(wish.created_at).toLocaleDateString('id-ID', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function WishesSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [wishes, setWishes] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', message: '', attendance: 'hadir' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const fetchWishes = useCallback(async () => {
    try {
      const res = await fetch('/api/wishes')
      const json = await res.json()
      if (json.data) setWishes(json.data)
    } catch (e) {
      console.error('Failed to fetch wishes:', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWishes()
  }, [fetchWishes])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.message.trim()) {
      setError('Nama dan ucapan wajib diisi.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Gagal mengirim ucapan.')

      // Prepend new wish to list
      setWishes((prev) => [json.data, ...prev])
      setSubmitted(true)
      setForm({ name: '', message: '', attendance: 'hadir' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{
        background: 'linear-gradient(180deg, #fdf6ec 0%, #faebd7 100%)',
      }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s ease',
          }}
        >
          <span className="text-4xl block mb-4">💌</span>
          <p className="font-sans text-gold-600 tracking-[0.4em] text-xs uppercase mb-3">RSVP & Ucapan</p>
          <h2 className="font-display text-4xl md:text-5xl text-chocolate font-light mb-4">
            Kirim <em className="font-script text-gold-600">Ucapan</em>
          </h2>
          <div className="ornament-line max-w-xs mx-auto mb-6">
            <span className="text-gold-400 text-sm">✦</span>
          </div>
          <p className="font-body italic text-chocolate/60 text-base">
            Tinggalkan pesan dan doa terbaik Anda untuk kedua mempelai
          </p>
        </div>

        {/* Form */}
        <div
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gold-200/60 mb-10"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s ease 0.2s',
          }}
        >
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4 animate-heartbeat">💝</div>
              <h3 className="font-display text-2xl text-chocolate mb-2">Terima Kasih!</h3>
              <p className="font-body text-chocolate/60">Ucapan Anda telah terkirim. Doa dan kehadiran Anda sangat berarti bagi kami.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label className="font-sans text-xs text-gold-600 tracking-widest uppercase block mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Masukkan nama Anda..."
                  className="w-full px-5 py-3 rounded-xl border border-gold-200 bg-gold-50/50 font-body text-chocolate text-base focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 transition-all"
                />
              </div>

              {/* Attendance */}
              <div>
                <label className="font-sans text-xs text-gold-600 tracking-widest uppercase block mb-2">
                  Konfirmasi Kehadiran *
                </label>
                <div className="flex gap-2 flex-wrap">
                  {ATTENDANCE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, attendance: opt.value }))}
                      className={`px-4 py-2 rounded-full text-sm font-sans border transition-all duration-200 ${
                        form.attendance === opt.value
                          ? 'bg-chocolate text-gold-300 border-chocolate shadow-md scale-105'
                          : 'bg-white text-chocolate/60 border-gold-200 hover:border-gold-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="font-sans text-xs text-gold-600 tracking-widest uppercase block mb-2">
                  Ucapan & Doa *
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tuliskan ucapan dan doa terbaik Anda..."
                  rows={4}
                  className="w-full px-5 py-3 rounded-xl border border-gold-200 bg-gold-50/50 font-body text-chocolate text-base focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-200 transition-all resize-none"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm font-sans">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold text-espresso font-sans text-sm tracking-widest uppercase py-4 px-8 rounded-full disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-espresso/30 border-t-espresso rounded-full animate-spin" />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <span>💌</span>
                    <span>Kirim Ucapan</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Wishes list */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: 'all 1s ease 0.4s',
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-300" />
            <p className="font-sans text-gold-600 text-xs tracking-widest uppercase">
              {wishes.length} Ucapan
            </p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-300" />
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-gold-200 border-t-gold-500 rounded-full animate-spin" />
            </div>
          ) : wishes.length === 0 ? (
            <div className="text-center py-10">
              <p className="font-body italic text-chocolate/40">Belum ada ucapan. Jadilah yang pertama!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-1">
              {wishes.map((wish, i) => (
                <WishCard key={wish.id} wish={wish} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}