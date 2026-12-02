"use client";

import Link from "next/link";
import { COPY, LANG_OPTIONS, useAeroWispLang, type Lang } from "./i18n";

function LanguageSelector({ lang, onChange }: { lang: Lang; onChange: (next: Lang) => void }) {
  return (
    <select
      className="language-select"
      value={lang}
      onChange={(e) => onChange(e.target.value as Lang)}
      aria-label="Language"
    >
      {LANG_OPTIONS.map((opt) => (
        <option key={opt.code} value={opt.code}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function SiteHeader() {
  const [lang, setLang] = useAeroWispLang();
  const t = COPY[lang];
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Primary navigation">
          <Link className="brand" href="/" aria-label="AeroWisp home">
            <span className="brand-mark" aria-hidden="true">
              <i />
            </span>
            <span>
              Aero<b>Wisp</b>
            </span>
          </Link>
          <div className="nav-links">
            <Link href="/#features">{t.navFeatures}</Link>
            <Link href="/support/">{t.navSupport}</Link>
            <Link href="/privacy/">{t.navPrivacy}</Link>
            <LanguageSelector lang={lang} onChange={setLang} />
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  const [lang] = useAeroWispLang();
  const t = COPY[lang];
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <div className="footer-copy">
          <div className="brand footer-brand">
            <span className="brand-mark small" aria-hidden="true">
              <i />
            </span>
            <span>
              Aero<b>Wisp</b>
            </span>
          </div>
          <p>© 2026 guogxy. {t.footRights}</p>
        </div>
        <div className="footer-links">
          <Link href="/support/">{t.footSupport}</Link>
          <Link href="/privacy/">{t.footPrivacy}</Link>
          <Link href="/terms/">{t.footTerms}</Link>
          <Link href="/licenses/">{t.footLicenses}</Link>
        </div>
      </div>
    </footer>
  );
}
