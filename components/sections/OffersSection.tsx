import Link from "next/link";
import { content } from "@/lib/content";

export default function OffersSection() {
  const { sectionLabel, sectionTitle, items } = content.offers;

  return (
    <section className="py-32 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1 border border-primary-400 text-primary-400 text-[10px] tracking-[0.3em] font-bold uppercase mb-6">
            {sectionLabel}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-white italic font-light">
            {sectionTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-neutral-900 p-12 flex flex-col items-start border-l border-primary-700/30"
            >
              <span className="text-secondary-400 text-[10px] tracking-widest font-bold uppercase mb-4">
                {item.badge}
              </span>
              <h3 className="font-display text-2xl text-white mb-2 italic">{item.title}</h3>
              {item.tag && (
                <span className="text-primary-400 text-sm font-semibold mb-4">{item.tag}</span>
              )}
              <p className="font-sans text-neutral-400 text-sm leading-relaxed mb-8">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="mt-auto font-sans text-xs uppercase tracking-widest border-b border-primary-400/40 pb-1 text-white hover:border-primary-400 hover:text-primary-400 transition-colors"
              >
                Enquire Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
