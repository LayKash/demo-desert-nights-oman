import Link from "next/link";
import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 flex flex-col lg:flex-row justify-between items-start gap-16">
        <div className="max-w-xs">
          <div className="text-xl font-serif text-secondary-300 mb-8 uppercase tracking-widest">
            {content.business.name}
          </div>
          <p className="font-sans text-sm leading-relaxed mb-8 text-neutral-500">
            {content.business.description}
          </p>
          <div className="flex gap-6">
            {content.business.socialLinks.instagram && (
              <a
                href={content.business.socialLinks.instagram}
                className="hover:text-secondary-300 transition-all text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
            {content.business.socialLinks.facebook && (
              <a
                href={content.business.socialLinks.facebook}
                className="hover:text-secondary-300 transition-all text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            )}
            {content.business.socialLinks.tripadvisor && (
              <a
                href={content.business.socialLinks.tripadvisor}
                className="hover:text-secondary-300 transition-all text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                TripAdvisor
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-16">
          <div className="flex flex-col gap-4">
            <span className="text-white font-semibold tracking-widest text-xs uppercase mb-2">
              Explore
            </span>
            {content.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-secondary-300 text-neutral-500 transition-all text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-white font-semibold tracking-widest text-xs uppercase mb-2">
              Legal
            </span>
            <a href="#" className="hover:text-secondary-300 text-neutral-500 transition-all text-sm">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-secondary-300 text-neutral-500 transition-all text-sm">
              Terms of Service
            </a>
          </div>
        </div>

        <div className="max-w-xs">
          <span className="text-white font-semibold tracking-widest text-xs uppercase mb-6 block">
            Contact
          </span>
          <p className="text-sm leading-loose text-neutral-500">
            {content.business.address}
            <br /><br />
            T:{" "}
            <a href={`tel:${content.business.phone}`} className="hover:text-secondary-300 transition-colors">
              {content.business.phone}
            </a>
            <br />
            E:{" "}
            <a href={`mailto:${content.business.email}`} className="hover:text-secondary-300 transition-colors">
              {content.business.email}
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 border-t border-neutral-900 text-[10px] tracking-widest uppercase flex flex-col md:flex-row justify-between items-center opacity-50">
        <span>&copy; {new Date().getFullYear()} {content.business.name}. All Rights Reserved.</span>
        <span className="mt-4 md:mt-0 italic font-serif text-xs tracking-normal">
          Silence is the ultimate luxury
        </span>
      </div>
    </footer>
  );
}
