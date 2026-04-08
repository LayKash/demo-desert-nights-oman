"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { content } from "@/lib/content";

export default function TestimonialsSection() {
  const { items } = content.testimonials;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % items.length), 8000);
    return () => clearInterval(t);
  }, [items.length]);

  const item = items[current];

  return (
    <section className="py-32 bg-neutral-50 text-neutral-900 relative overflow-hidden">
      {/* Decorative quote mark */}
      <div className="absolute top-12 right-12 opacity-[0.04] pointer-events-none">
        <svg className="w-64 h-64" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        {item.rating && (
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: item.rating }).map((_, j) => (
              <Star key={j} className="w-5 h-5 fill-secondary-500 text-secondary-500" />
            ))}
          </div>
        )}

        <blockquote className="font-display text-3xl md:text-5xl italic leading-snug mb-12 font-light text-neutral-800 transition-opacity duration-700">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        <cite className="not-italic font-sans text-xs tracking-widest uppercase text-neutral-500">
          — {item.author}{item.source ? `, ${item.source}` : ""}
        </cite>

        <div className="flex justify-center gap-2 mt-12">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-1.5 bg-primary-600"
                  : "w-2 h-1.5 bg-neutral-300 hover:bg-neutral-400"
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
