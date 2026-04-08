import Link from "next/link";
import { content } from "@/lib/content";

export default function CtaSection() {
  const { headline, subheadline, backgroundImage, ctaPrimary, ctaSecondary } = content.cta;

  return (
    <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-neutral-900/40" />
      <div className="relative z-10 text-center px-6">
        <h2 className="font-display text-5xl md:text-7xl text-white italic mb-6 font-light">
          {headline}
        </h2>
        <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">{subheadline}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={ctaPrimary.href}
            className="px-12 py-5 bg-secondary-500 text-white text-sm font-bold tracking-widest uppercase hover:bg-primary-700 transition-colors"
          >
            {ctaPrimary.label}
          </Link>
          <Link
            href={ctaSecondary.href}
            className="px-12 py-5 border border-white/30 text-white text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all"
          >
            {ctaSecondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
