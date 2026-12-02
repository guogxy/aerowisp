"use client";

import Link from "next/link";
import { COPY, useAeroWispLang } from "./i18n";
import { SiteFooter, SiteHeader } from "./site-chrome";

function RadarIllustration() {
  return (
    <div className="radar-device" role="img" aria-label="AeroWisp radar illustration">
      <div className="radar-topline">
        <span>
          <i className="live-dot" /> LIVE AIRSPACE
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
          HEADING <b>000°</b>
        </span>
        <span>
          TRACKS <b>07</b>
        </span>
        <span>
          AGE <b>12s</b>
        </span>
      </div>
    </div>
  );
}

export default function HomeClient() {
  const [lang] = useAeroWispLang();
  const t = COPY[lang];

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1>
              {t.heroH1a}
              <span>{t.heroH1b}</span>
            </h1>
            <p className="lede">{t.heroLede}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#features">
                {t.heroCta1}
                <span aria-hidden="true"> ↓</span>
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
            <p className="eyebrow">{t.stmtEyebrow}</p>
            <h2>{t.stmtH2}</h2>
            <p>{t.stmtP}</p>
          </div>
        </section>

        <section className="feature-section" id="features">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.featEyebrow}</p>
                <h2>{t.featH2}</h2>
              </div>
              <p>{t.featSub}</p>
            </div>
            <div className="feature-grid">
              {t.features.map((feature) => (
                <article key={feature.n} className="feature-card">
                  <span className="feature-number">{feature.n}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="showcase-section wrap">
          <div className="showcase-copy">
            <p className="eyebrow">{t.srcEyebrow}</p>
            <h2>{t.srcH2}</h2>
            <p>{t.srcP}</p>
            <Link className="inline-link" href="/licenses/">
              {t.srcLink}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
          <div className="source-card">
            <div>
              <span className="source-kicker">CURRENT SOURCE</span>
              <strong>DEMO · RECORDED AIRSPACE</strong>
              <small>SYNTHETIC · 120s LOOP</small>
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
            <p className="eyebrow">{t.trustEyebrow}</p>
            <h2>{t.trustH2}</h2>
          </div>
          <div>
            <p>{t.trustP}</p>
            <Link className="inline-link" href="/privacy/">
              {t.trustLink}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </section>

        <section className="legal-cards wrap" aria-label="AeroWisp information">
          <Link href="/support/">
            <span>01</span>
            <strong>{t.card1}</strong>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/privacy/">
            <span>02</span>
            <strong>{t.card2}</strong>
            <i aria-hidden="true">↗</i>
          </Link>
          <Link href="/terms/">
            <span>03</span>
            <strong>{t.card3}</strong>
            <i aria-hidden="true">↗</i>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
