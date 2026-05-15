"use client";
import { useState, useEffect, useRef } from "react";
import { weddingConfig } from "@/lib/config";

function CountdownBox({ value, label }) {
  return (
    <div className="countdown-box rounded-2xl px-4 py-5 md:px-8 md:py-7 flex flex-col items-center min-w-[70px] shadow-lg">
      <span className="font-display text-5xl md:text-6xl font-light text-chocolate leading-none tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-sans text-gold-600 text-xs tracking-[0.3em] uppercase mt-2">
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isDone, setIsDone] = useState(false);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const target = new Date(weddingConfig.weddingDate);
      const diff = target - now;

      if (diff <= 0) {
        setIsDone(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-24 px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #3d1c02 0%, #5c2e07 40%, #3d1c02 100%)",
      }}
    >
      {/* BG pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(240,188,94,0.8) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gold-400/10 blur-3xl pointer-events-none" />

      <div
        className="relative z-10 max-w-3xl mx-auto text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        {/* Header */}
        <div className="flex justify-center mb-4">
          <span className="text-gold-300 text-2xl animate-heartbeat">❤</span>
        </div>
        <p className="font-sans text-gold-400 tracking-[0.4em] text-xs uppercase mb-3">
          Menuju Hari Bahagia
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-white font-light mb-2">
          Hitung Mundur
        </h2>
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-px w-16 bg-gold-400/50" />
          <span className="text-gold-300 text-sm">✦</span>
          <div className="h-px w-16 bg-gold-400/50" />
        </div>

        {isDone ? (
          <div className="text-center">
            <p className="font-script text-white text-5xl mb-4">
              Hari Bahagia Telah Tiba! 🎉
            </p>
            <p className="font-body text-gold-300 text-lg italic">
              Semoga menjadi pernikahan yang penuh berkah
            </p>
          </div>
        ) : (
          <>
            {/* Countdown boxes */}
            <div className="flex items-center justify-center gap-3 md:gap-5 flex-wrap">
              <CountdownBox value={timeLeft.days} label="Hari" />
              <span className="text-gold-400 text-4xl font-light mb-6 self-center">
                :
              </span>
              <CountdownBox value={timeLeft.hours} label="Jam" />
              <span className="text-gold-400 text-4xl font-light mb-6 self-center">
                :
              </span>
              <CountdownBox value={timeLeft.minutes} label="Menit" />
              <span className="text-gold-400 text-4xl font-light mb-6 self-center">
                :
              </span>
              <CountdownBox value={timeLeft.seconds} label="Detik" />
            </div>

            {/* Wedding date */}
            <div className="mt-10 inline-block border border-gold-400/30 rounded-full px-8 py-3">
              <p className="font-body text-gold-200 text-base tracking-widest">
                📅 {weddingConfig.akad.date}
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
