"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { content } from "@/lib/content";

export default function HeroSection() {
  const { slides, ctaPrimary, ctaSecondary } = content.hero;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${s.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      <div className="absolute inset-0 bg-neutral-900/40 z-10" />

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <span className="font-sans text-secondary-400 tracking-[0.4em] text-xs font-semibold mb-6 block uppercase">
          {slide.label}
        </span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 font-light italic">
          {slide.headline}
        </h1>
        <p className="font-serif text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto italic font-light">
          {slide.sub}
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href={ctaPrimary.href}
            className="px-10 py-5 bg-primary-700 text-white text-sm font-bold tracking-widest uppercase transition-all hover:shadow-[0_0_20px_rgba(139,69,19,0.4)]"
          >
            {ctaPrimary.label}
          </Link>
          <Link
            href={ctaSecondary.href}
            className="px-10 py-5 border border-white/30 text-white text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all"
          >
            {ctaSecondary.label}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-8 h-1.5 bg-secondary-400" : "w-2 h-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 opacity-60">
        <span className="text-white text-[10px] tracking-widest uppercase">Scroll to Discover</span>
        <div className="w-px h-12 bg-white/40" />
      </div>
    </section>
  );
}
