import Reveal from "./Reveal";
import "./IntroLetter.css";

export default function IntroLetter({ t }) {
  return (
    <section className="intro-letter">
      <div className="wrap">
        <div className="letter-grid">
          <Reveal>
            <div className="letter-portrait ph ph-photo-2 ph-grain">
              <div className="label">Mary, 2024 — Mandello</div>
            </div>
            <div style={{ marginTop: 30 }}>
              <div className="eyebrow">{t("home.intro.eyebrow")}</div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <p className="letter-body">{t("home.intro.body")}</p>
            <div className="letter-sig">{t("home.intro.signed")}</div>
            <div style={{ marginTop: 50 }}>
              <a href="#" className="link-arrow">
                <span>{t("cta.discover")}</span> <span>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
