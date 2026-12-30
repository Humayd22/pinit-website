import Link from "next/link";
import { Wordmark } from "./LogoMark";

/**
 * Top navigation (Figma 01 · Hero). Desktop: Features · Friends · "Get the app".
 * Phones: logo and "Get the app" only. "Get the app" scrolls to the download
 * section on desktop and goes to the smart /get link on phones.
 */
export default function Nav() {
  const pill =
    "inline-flex h-8 items-center justify-center rounded-full bg-aura-brand px-[14px] text-[14px] leading-5 text-content-inverse transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-bubble";

  return (
    <nav aria-label="Main" className="w-full px-5 md:px-8 lg:px-10">
      <div className="mx-auto flex h-[74px] w-full lg:h-[92px] max-w-content items-center justify-between font-body">
        <Link href="/" aria-label="Pinit home">
          <Wordmark />
        </Link>
        <div className="flex items-center">
          <a href="/#features" className="hidden text-[15px] font-medium text-content-primary lg:inline">
            Features
          </a>
          <a href="/#friends" className="ml-[50px] hidden text-[15px] font-medium text-content-primary lg:inline">
            Friends
          </a>
          <a href="/#download" className={`${pill} ml-[83px] hidden lg:inline-flex`}>
            Get the app
          </a>
          <a href="/get?src=nav" className={`${pill} lg:hidden`}>
            Get the app
          </a>
        </div>
      </div>
    </nav>
  );
}
