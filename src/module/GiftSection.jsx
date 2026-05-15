'use client'
import { useEffect, useRef, useState } from 'react'
import { weddingConfig } from '@/lib/config'

function BankCard({ account }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(account.accountNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gold-200/60 shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Bank name */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-chocolate to-espresso flex items-center justify-center shadow-md">
          <span className="text-gold-300 font-display font-bold text-lg">
            {account.bank.slice(0, 1)}
          </span>
        </div>
        <div>
          <p className="font-sans text-xs text-gold-600 tracking-widest uppercase">Bank</p>
          <p className="font-display text-xl text-chocolate font-semibold">{account.bank}</p>
        </div>
      </div>

      {/* Account number */}
      <div className="bg-gold-50 rounded-xl px-5 py-3 mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-sans text-xs text-gold-600/70 tracking-wider uppercase mb-1">Nomor Rekening</p>
          <p className="font-mono text-chocolate text-lg font-semibold tracking-widest">{account.accountNumber}</p>
        </div>
        <button
          onClick={handleCopy}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-sans tracking-wider uppercase transition-all duration-200 ${
            copied
              ? 'bg-green-500 text-white'
              : 'bg-chocolate text-gold-300 hover:bg-espresso'
          }`}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>

      {/* Account name */}
      <p className="font-body text-chocolate/60 text-sm">
        a.n. <span className="text-chocolate font-medium">{account.accountName}</span>
      </p>
    </div>
  )
}

export default function GiftSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('transfer')
  const [addressCopied, setAddressCopied] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(weddingConfig.giftAddress)
    setAddressCopied(true)
    setTimeout(() => setAddressCopied(false), 2000)
  }

  return (
    <section ref={ref} className="py-24 px-6 bg-cream section-bg-floral">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s ease',
          }}
        >
          <span className="text-4xl block mb-4">🎁</span>
          <p className="font-sans text-gold-600 tracking-[0.4em] text-xs uppercase mb-3">Hadiah Pernikahan</p>
          <h2 className="font-display text-4xl md:text-5xl text-chocolate font-light mb-4">
            Wedding <em className="font-script text-gold-600">Gift</em>
          </h2>
          <div className="ornament-line max-w-xs mx-auto mb-6">
            <span className="text-gold-400 text-sm">✦</span>
          </div>
          <p className="font-body italic text-chocolate/60 text-base max-w-md mx-auto leading-relaxed">
            Doa restu Anda adalah hadiah terbaik bagi kami. Namun jika Anda ingin memberikan tanda kasih, berikut ini cara yang bisa dipilih.
          </p>
        </div>

        {/* Tabs */}
        <div
          className="flex rounded-full p-1 bg-gold-100 border border-gold-200 mb-8 mx-auto max-w-sm"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'all 1s ease 0.2s',
          }}
        >
          {['transfer', 'address'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-full text-sm font-sans tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-chocolate text-gold-300 shadow-md'
                  : 'text-chocolate/60 hover:text-chocolate'
              }`}
            >
              {tab === 'transfer' ? '🏦 Transfer Bank' : '📦 Kirim Hadiah'}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s ease 0.3s',
          }}
        >
          {activeTab === 'transfer' && (
            <div className="flex flex-col gap-4">
              {weddingConfig.bankAccounts.map((account, i) => (
                <BankCard key={i} account={account} />
              ))}
            </div>
          )}

          {activeTab === 'address' && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gold-200/60 shadow-lg text-center">
              <span className="text-5xl block mb-4">📦</span>
              <p className="font-sans text-xs text-gold-600 tracking-widest uppercase mb-3">Alamat Pengiriman</p>
              <p className="font-body text-chocolate text-base leading-relaxed mb-6 max-w-sm mx-auto">
                {weddingConfig.giftAddress}
              </p>
              <button
                onClick={handleCopyAddress}
                className={`btn-gold text-espresso font-sans text-xs tracking-widest uppercase px-8 py-3 rounded-full transition-all ${
                  addressCopied ? 'bg-green-500 text-white' : ''
                }`}
              >
                {addressCopied ? '✓ Alamat Disalin' : '📋 Salin Alamat'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}