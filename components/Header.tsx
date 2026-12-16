import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/lib/types";

export default function Header({ locale }: { locale: Locale }) {
  const home = locale === "es" ? "/" : "/en";
  return (
    <header className="site-header commercial-header">
      <div className="shell header-inner">
        <Link href={home} className="brand" aria-label="Naralimon">
          <span className="brand-image">
            <Image src="/logo/logo.png" alt="Naralimon" fill sizes="190px" priority className="object-contain" />
          </span>
        </Link>
        <nav className="teaser-language-nav" aria-label={locale === "es" ? "Seleccionar idioma" : "Choose language"}>
          <LanguageSwitcher locale={locale} />
        </nav>
      </div>
    </header>
  );
}
