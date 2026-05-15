"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { weddingConfig } from "@/lib/config";

export default function OpeningSection({ onOpen }) {
  const [petals, setPetals] = useState([]);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 8 + Math.random() * 12,
    }));
    setPetals(newPetals);
  }, []);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden opening-overlay">
      {/* Petals */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal text-rose-300 select-none"
          style={{
            left: `${petal.left}%`,
            top: "-20px",
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        >
          🌸
        </div>
      ))}

      {/* Decorative corners */}
      <div className="absolute top-4 left-4 text-gold-300 text-4xl opacity-40">
        ✦
      </div>
      <div className="absolute top-4 right-4 text-gold-300 text-4xl opacity-40">
        ✦
      </div>
      <div className="absolute bottom-4 left-4 text-gold-300 text-4xl opacity-40">
        ✦
      </div>
      <div className="absolute bottom-4 right-4 text-gold-300 text-4xl opacity-40">
        ✦
      </div>

      {/* Ornamental border */}
      <div className="absolute inset-4 border border-gold-400/20 pointer-events-none" />
      <div className="absolute inset-6 border border-gold-400/10 pointer-events-none" />

      {/* Main content */}
      <div
        className="relative text-center px-8 py-12 max-w-sm w-full mx-4"
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? "scale(0.9)" : "scale(1)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Top ornament */}
        <div className="flex justify-center mb-6">
          <span className="text-gold-300 text-2xl">❈</span>
        </div>

        {/* Bismillah */}
        <p className="font-script text-gold-300 text-xl mb-2 opacity-80">
          Bismillahirrahmanirrahim
        </p>

        {/* Couple photo frame */}
        <div className="relative w-48 h-48 mx-auto mb-6">
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-full border-2 border-gold-400/40 animate-spin-slow" />
          <div
            className="absolute inset-2 rounded-full border border-gold-300/30"
            style={{ animationDuration: "15s" }}
          />

          {/* Photo */}
          <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-gold-400/60">
            <Image
              src="https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=300&h=300&fit=crop"
              alt="Couple"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Corner gems */}
          {[
            "top-0 left-1/2 -translate-x-1/2",
            "bottom-0 left-1/2 -translate-x-1/2",
            "left-0 top-1/2 -translate-y-1/2",
            "right-0 top-1/2 -translate-y-1/2",
          ].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-3 h-3 bg-gold-400 rounded-full border border-gold-200/50`}
            />
          ))}
        </div>

        {/* Wedding label */}
        <p className="font-sans text-gold-400/70 tracking-[0.4em] text-xs uppercase mb-3">
          The Wedding of
        </p>

        {/* Names */}
        <h1 className="font-script text-white text-5xl leading-tight mb-1 drop-shadow-lg">
          {weddingConfig.groom.name}
        </h1>
        <div className="flex items-center justify-center gap-3 my-2">
          <div className="h-px w-12 bg-gold-400/50" />
          <span className="text-gold-300 text-xl">❤</span>
          <div className="h-px w-12 bg-gold-400/50" />
        </div>
        <h1 className="font-script text-white text-5xl leading-tight mb-6 drop-shadow-lg">
          {weddingConfig.bride.name}
        </h1>

        {/* Date */}
        <p className="font-body text-gold-200/80 text-sm tracking-widest mb-8">
          28 . 12 . 2024
        </p>

        {/* Open button */}
        <button
          onClick={handleOpen}
          className="group relative btn-gold text-espresso font-sans font-500 tracking-widest text-xs uppercase px-10 py-4 rounded-full overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            <span>💌</span>
            <span>Buka Undangan</span>
          </span>
          {/* Shimmer effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </button>

        <p className="mt-4 text-gold-400/50 text-xs font-sans">
          Kepada Yth. Tamu Undangan
        </p>

        {/* Bottom ornament */}
        <div className="flex justify-center mt-6">
          <span className="text-gold-300 text-xl">❈</span>
        </div>
      </div>
    </div>
  );
}
