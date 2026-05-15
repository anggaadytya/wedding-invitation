"use client";
import { useEffect, useRef, useState } from "react";
import { weddingConfig } from "@/lib/config";

function TimelineItem({ item, index, visible }) {
  const isRight = index % 2 === 0;

  return (
    <div
      className="relative mb-12"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateX(0)"
          : isRight
            ? "translateX(-60px)"
            : "translateX(60px)",
        transition: `all 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
      }}
    >
      <div className="grid grid-cols-1 items-center pl-16 md:grid-cols-2 md:pl-0">
        {/* LEFT SIDE */}
        <div className={`${isRight ? "md:pr-14" : "md:pr-14 md:order-1"}`}>
          {!isRight && (
            <div className="rounded-2xl border border-gold-200/50 bg-white/80 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-xl">
              <div className="mb-3 text-3xl">{item.emoji}</div>

              <div className="mb-3 inline-block rounded-full bg-gradient-to-r from-chocolate to-espresso px-4 py-1 text-xs uppercase tracking-widest text-gold-300">
                {item.year}
              </div>

              <h3 className="mb-2 font-display text-2xl font-medium text-chocolate">
                {item.title}
              </h3>

              <p className="font-body text-base leading-relaxed text-chocolate/70">
                {item.story}
              </p>
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className={`${isRight ? "md:pl-14" : "md:pl-14 md:order-2"}`}>
          {isRight && (
            <div className="rounded-2xl border border-gold-200/50 bg-white/80 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/70 hover:shadow-xl">
              <div className="mb-3 text-3xl">{item.emoji}</div>

              <div className="mb-3 inline-block rounded-full bg-gradient-to-r from-chocolate to-espresso px-4 py-1 text-xs uppercase tracking-widest text-gold-300">
                {item.year}
              </div>

              <h3 className="mb-2 font-display text-2xl font-medium text-chocolate">
                {item.title}
              </h3>

              <p className="font-body text-base leading-relaxed text-chocolate/70">
                {item.story}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CENTER ICON */}
      <div className="absolute left-6 top-8 z-10 flex -translate-x-1/2 md:left-1/2">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-gold-400 to-gold-600 shadow-xl">
          <span className="text-xl text-white">{item.emoji}</span>
        </div>
      </div>
    </div>
  );
}

export default function LoveStorySection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(135deg, #3d1c02 0%, #5c2e07 40%, #3d1c02 100%)",
      }}
    >
      {/* Dot pattern bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(240,188,94,0.8) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s ease",
          }}
        >
          <p className="font-sans text-gold-400 tracking-[0.4em] text-xs uppercase mb-3">
            Perjalanan Kami
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-light mb-4">
            Our <em className="font-script text-gold-300">Love Story</em>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gold-400/50" />
            <span className="text-gold-300 text-sm">✦</span>
            <div className="h-px w-16 bg-gold-400/50" />
          </div>
        </div>

        {/* Timeline wrapper */}
        <div className="relative">
          {/* Vertical center line (desktop) */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold-400/60 to-transparent" />

          {/* Items */}
          {weddingConfig.loveStory.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
