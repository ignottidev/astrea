import { ChevronDown, MessageCircle, Menu } from "lucide-react";
import Link from "next/link";
import { discordInvite, navItems, secondaryNavItems } from "@/lib/content";

export function Header() {
  return (
    <header className="site-header fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="brand-lockup flex items-center text-white" aria-label="Astrea">
          <span className="display brand-name text-2xl leading-none md:text-3xl">Astrea</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="nav-rail hidden items-center gap-2 text-[0.7rem] font-bold uppercase lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link rounded px-3 py-2 transition"
            >
              {item.label}
            </Link>
          ))}
          <details className="wiki-menu relative">
            <summary className="nav-link flex cursor-pointer list-none items-center gap-1 rounded px-3 py-2 transition">
              Wiki
              <ChevronDown size={13} />
            </summary>
            <div className="wiki-menu-panel absolute right-0 top-10 z-20 grid min-w-52 gap-1 rounded-md border border-white/10 bg-[#0e0c08]/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,.48)] backdrop-blur-xl">
              {secondaryNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link rounded px-3 py-2 text-xs font-bold uppercase transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={discordInvite}
            className="button-primary header-discord hidden gap-3 sm:inline-flex"
            rel="noreferrer"
            target="_blank"
          >
            Registrar no Beta
            <MessageCircle size={16} strokeWidth={2.4} />
          </a>

          <details className="mobile-menu relative lg:hidden">
            <summary
              className="mobile-menu-button grid h-11 w-11 cursor-pointer list-none place-items-center rounded border"
              aria-label="Abrir menu"
            >
              <Menu size={19} />
            </summary>
            <div className="mobile-menu-panel absolute right-0 top-14 w-72 rounded-md border p-3 shadow-[0_24px_80px_rgba(0,0,0,.48)] backdrop-blur-xl">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link block rounded px-3 py-3 text-sm font-bold uppercase transition"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-white/10" />
              {secondaryNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link block rounded px-3 py-3 text-sm font-bold uppercase transition"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={discordInvite}
                className="button-primary mt-3 inline-flex w-full gap-3"
                rel="noreferrer"
                target="_blank"
              >
                Registrar no Beta
                <MessageCircle size={16} />
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
