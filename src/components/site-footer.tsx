import Link from "next/link";
import Image from "next/image";
import { discordInvite, navItems, secondaryNavItems } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t px-5 py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.34fr_0.66fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="footer-mark">
              <Image
                alt=""
                className="object-contain"
                fill
                sizes="52px"
                src="/media/astrea/astrea-logo.png"
              />
            </span>
            <div>
              <p className="display text-4xl">Astrea</p>
              <p className="mt-1 text-xs font-bold uppercase text-amber-200/75">
                Nexus. Territorio. Fama.
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-5">
          <nav className="flex flex-wrap gap-4 text-xs font-bold uppercase text-zinc-300">
            {[...navItems, ...secondaryNavItems].map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[var(--old-gold)]">
                {item.label}
              </Link>
            ))}
            <a
              href={discordInvite}
              className="hover:text-[var(--old-gold)]"
              rel="noreferrer"
              target="_blank"
            >
              Discord oficial
            </a>
            <a
              href="https://github.com/Nick11014/Astrea-Factions-Wiki/wiki"
              className="hover:text-[var(--old-gold)]"
              rel="noreferrer"
              target="_blank"
            >
              Wiki
            </a>
          </nav>
          <p className="max-w-3xl text-sm leading-6 text-zinc-500">
            Astrea nao e afiliada a Hypixel Studios, Riot Games ou Hytale. Hytale
            e marca de seus respectivos proprietarios. O acesso ao beta e
            organizado exclusivamente pelo Discord oficial informado neste site.
          </p>
        </div>
      </div>
    </footer>
  );
}
