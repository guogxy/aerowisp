"use client";

import Link from "next/link";
import { COPY, useAeroWispLang } from "./i18n";
import { SiteFooter, SiteHeader } from "./site-chrome";

function RadarIllustration() {
  return (
    <div className="radar-device" role="img" aria-label="AeroWisp radar illustration">
      <div className="radar-topline">
        <span>
          <i className="live-dot" /> Live airspace
        </span>
        <b>12.6 NM</b>
      </div>
      <div className="radar-screen">
        <span className="radar-cross horizontal" />
        <span className="radar-cross vertical" />
        <span className="radar-ring ring-one" />
        <span className="radar-ring ring-two" />
        <span className="radar-ring ring-three" />
        <span className="radar-sweep" />
        <span className="radar-target target-a" />
        <span className="radar-target target-b" />
        <span className="radar-target target-c" />
        <span className="radar-target target-d" />
        <span className="north-mark">N</span>
        <span className="radar-center" />
      </div>
      <div className="radar-readout">
        <span>
          Heading <b>000°</b>
        </span>
        <span>
          Tracks <b>07</b>
        </span>
        <span>
          Age <b>12s</b>
        </span>
      </div>
    </div>
  );
}

export default function HomeClient() {
  const [lang] = useAeroWispLang();
  const t = COPY[lang];
  const arrowDown = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
  const arrowRight = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
  const arrowUpRight = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>
              {t.heroH1a}
              <span>{t.heroH1b}</span>
            </h1>
            <p className="lede">{t.heroLede}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#features">
                <span>{t.heroCta1}</span>
                {arrowDown}
              </Link>
              <Link className="button button-secondary" href="/privacy/">
                {t.heroCta2}
              </Link>
            </div>
            <p className="availability">
              <span className="pulse-line" /> {t.heroAvail}
            </p>
          </div>
          <RadarIllustration />
        </section>

        <section className="statement-section">
          <div className="wrap statement-grid">
            <h2>{t.stmtH2}</h2>
            <p>{t.stmtP}</p>
          </div>
        </section>

        <section className="feature-section" id="features">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <h2>{t.featH2}</h2>
              </div>
              <p>{t.featSub}</p>
            </div>
            <ol className="feature-grid">
              {t.features.map((feature) => (
                <li key={feature.n} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="showcase-section wrap">
          <div className="showcase-copy">
            <h2>{t.srcH2}</h2>
            <p>{t.srcP}</p>
            <Link className="inline-link" href="/licenses/">
              <span>{t.srcLink}</span>
              {arrowRight}
            </Link>
          </div>
          <div className="source-card">
            <div>
              <span className="source-kicker">Current source</span>
              <strong>Demo: Recorded Airspace</strong>
              <small>Synthetic scene, 120s loop</small>
            </div>
            <div className="source-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </section>

        <section className="trust-section wrap">
          <div>
            <h2>{t.trustH2}</h2>
          </div>
          <div>
            <p>{t.trustP}</p>
            <Link className="inline-link" href="/privacy/">
              <span>{t.trustLink}</span>
              {arrowRight}
            </Link>
          </div>
        </section>

        <section className="legal-cards wrap" aria-label="AeroWisp information">
          <Link href="/support/">
            <span>01</span>
            <strong>{t.card1}</strong>
            {arrowUpRight}
          </Link>
          <Link href="/privacy/">
            <span>02</span>
            <strong>{t.card2}</strong>
            {arrowUpRight}
          </Link>
          <Link href="/terms/">
            <span>03</span>
            <strong>{t.card3}</strong>
            {arrowUpRight}
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
