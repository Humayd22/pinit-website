import Link from "next/link";
import LogoMark from "@/components/aura/LogoMark";

// The frame every link page shares (Figma "Web / Mobile" link pages, 873:32111…32258):
// a slim top bar with the wordmark, the page, and a slim footer. Designed at 390 wide;
// on bigger screens it stays a centred column up to 480 px.

export function TopBar() {
  return (
    <div className="px-5 py-[14px]">
      <Link href="/" aria-label="Pinit home" className="inline-flex items-center gap-[6px]">
        <LogoMark height={22} />
        <span className="font-display text-[17px] font-light leading-none text-content-primary">Pinit</span>
      </Link>
    </div>
  );
}

export function LinkFooter() {
  const link = "underline-offset-2 hover:underline";
  return (
    <footer className="flex flex-col gap-[6px] px-5 pb-8 pt-6 font-body text-[12px] text-content-tertiary">
      <p>Pinit · Pin the places you love</p>
      <p>
        <a href="/privacy" className={link}>Privacy</a> · <a href="/terms" className={link}>Terms</a> ·{" "}
        <a href="/support" className={link}>Support</a>
      </p>
    </footer>
  );
}

export default function LinkShell({ children, topBar = true }: { children: React.ReactNode; topBar?: boolean }) {
  return (
    <div className="min-h-screen bg-white font-body text-content-primary md:bg-aura-surface-secondary md:py-10">
      <div className="relative mx-auto w-full max-w-[480px] overflow-hidden bg-white md:rounded-panel md:shadow-card">
        {topBar && <TopBar />}
        <main>{children}</main>
        <LinkFooter />
      </div>
    </div>
  );
}
