import Link from "next/link";
import { Wordmark } from "./LogoMark";

const links = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "mailto:pinit.location@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/pinit.world/", external: true },
];

/** Figma 07 · Footer */
export default function Footer() {
  return (
    <footer className="w-full px-5 font-body md:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-content border-t border-aura-border pb-8 pt-9 lg:pb-[79px] lg:pt-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" aria-label="Pinit home">
              <Wordmark />
            </Link>
            <p className="mt-[18px] text-[14px] text-content-secondary">Save and share the places you love.</p>
          </div>
          <div className="flex flex-col gap-[18px] md:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-[30px] gap-y-3 pt-[6px] text-[15px] text-content-primary">
                {links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {l.label}
                      </a>
                    ) : (
                      <a href={l.href} className="hover:underline">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-[14px] text-content-tertiary">© {new Date().getFullYear()} Pinit</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
