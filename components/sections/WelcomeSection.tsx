import { content } from "@/lib/content";

export default function WelcomeSection() {
  return (
    <section className="bg-neutral-50 text-neutral-900 py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="font-sans text-primary-600 tracking-[0.3em] text-xs font-bold mb-6 block uppercase">
          Welcome
        </span>
        <h2 className="font-display text-4xl md:text-6xl mb-10 leading-tight italic font-light">
          An Arabian Desert Escape
        </h2>
        <div className="w-24 h-px bg-primary-600 mx-auto mb-10" />
        <p className="font-sans text-lg md:text-xl leading-relaxed text-neutral-600 max-w-2xl mx-auto">
          {content.business.longDescription[0]}
        </p>
      </div>
    </section>
  );
}
