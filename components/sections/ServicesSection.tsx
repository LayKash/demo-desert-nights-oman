import Link from "next/link";
import { content } from "@/lib/content";

export default function ServicesSection() {
  const { sectionLabel, sectionTitle, items } = content.services;
  const displayItems = items.slice(0, 3);

  return (
    <section className="py-32 bg-neutral-900 overflow-hidden">
      <div className="px-6 lg:px-12 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="font-sans text-secondary-400 tracking-[0.3em] text-xs font-semibold mb-4 block uppercase">
            {sectionLabel}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl italic font-light text-white">
            {sectionTitle}
          </h2>
        </div>
        <Link
          href="/services"
          className="font-sans text-sm uppercase tracking-widest border-b border-primary-400 text-primary-400 pb-1 hover:text-primary-300 transition-colors"
        >
          View All Rooms
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-4 md:px-0">
        {displayItems.map((item, i) => (
          <div
            key={item.name}
            className={`group relative aspect-[3/4] overflow-hidden bg-neutral-800 ${
              i === 1 ? "md:-translate-y-12" : ""
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60" />
            {item.badge && (
              <span className="absolute top-6 left-6 px-3 py-1 bg-secondary-500 text-white text-[10px] font-bold tracking-widest uppercase">
                {item.badge}
              </span>
            )}
            <div className="absolute bottom-12 left-12 right-12">
              <span className="font-sans text-xs tracking-widest text-primary-400 mb-2 block uppercase">
                {item.meta?.size || "Desert Living"}
              </span>
              <h3 className="font-serif text-3xl mb-2 text-white">{item.name}</h3>
              <p className="text-sm text-white/60 mb-6 line-clamp-2 hidden md:block">
                {item.description}
              </p>
              <Link
                href={`/services#${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-white/60 group-hover:text-primary-400 transition-colors"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
