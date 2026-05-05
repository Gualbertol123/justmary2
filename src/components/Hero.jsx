import { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero({ t }) {
  const petalsRef = useRef(null);

  useEffect(() => {
    const wrap = petalsRef.current;
    if (!wrap) return;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement("div");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = (10 + Math.random() * 12) + "s";
      p.style.animationDelay = (-Math.random() * 18) + "s";
      p.style.opacity = 0.3 + Math.random() * 0.4;
      p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
      wrap.appendChild(p);
    }
    return () => { wrap.innerHTML = ""; };
  }, []);

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-strokes" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <path className="s1" d="M0,420 Q400,380 800,440 T1600,420"/>
          <path className="s1" d="M0,460 Q400,430 800,490 T1600,460"/>
          <path className="s2" d="M0,500 Q400,470 800,540 T1600,500"/>
          <path className="s2" d="M0,540 Q400,520 800,580 T1600,540"/>
          <path className="s3" d="M0,580 Q400,560 800,620 T1600,580"/>
          <path className="s3" d="M0,620 Q400,610 800,660 T1600,620"/>
        </svg>
      </div>
      <div className="petals" ref={petalsRef} aria-hidden="true" />
      <div className="hero-corner">
        Lago di Como<br />
        45.91°N · 9.32°E<br />
        Vol. XV · MMXXVI
      </div>
      <div className="wrap hero-content">
        <div className="hero-eyebrow">{t("home.eyebrow")}</div>
        <h1 className="display" style={{ marginTop: 18 }}>
          <span className="ln"><span>{t("home.hero.line1")}</span></span>
          <span className="ln"><span>{t("home.hero.line2")}</span></span>
          <span className="ln"><span>{t("home.hero.line3")}</span></span>
        </h1>
        <div className="hero-meta">
          <p className="hero-sub">{t("home.hero.sub")}</p>
          <div className="hero-scroll">
            <span className="ln" />
            <span>{t("home.scroll")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
