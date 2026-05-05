import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./About.css";

const timeline = [
  { yr: "2009", title: "Inizio", body: "Apro lo studio a Mandello del Lario dopo dieci anni nella moda milanese." },
  { yr: "2014", title: "Primi internazionali", body: "Cominciano i destination wedding: coppie da Stati Uniti, Germania, Regno Unito." },
  { yr: "2018", title: "Sole Symbol", body: "Decido di limitarmi a otto matrimoni per stagione. Per fare bene ci vuole tempo." },
  { yr: "2022", title: "Atelier", body: "Apro lo studio attuale, con sala mostre per i fornitori e libreria di campioni." },
  { yr: "2026", title: "Oggi", body: "Scrivo questo sito, da zero, mentre pianifico i prossimi tre matrimoni." },
];

const facts = [
  { k: "about.fact1.k", v: "about.fact1.v" },
  { k: "about.fact2.k", v: "about.fact2.v" },
  { k: "about.fact3.k", v: "about.fact3.v" },
  { k: "about.fact4.k", v: "about.fact4.v" },
];

export default function About({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        titleAccent={t("about.title2")}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="about-grid">
            <Reveal>
              <div className="about-portrait ph ph-photo-2 ph-grain">
                <div className="ph-label">Mary — Mandello, 2024</div>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <p className="lede">{t("about.lede")}</p>
              <p style={{ marginTop: 30 }}>{t("about.p1")}</p>
              <p style={{ marginTop: 18 }}>{t("about.p2")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal className="facts">
            {facts.map(({ k, v }) => (
              <div className="f" key={k}>
                <div className="k">{t(k)}</div>
                <div className="v">{t(v)}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="timeline section">
        <div className="wrap">
          <Reveal className="eyebrow" style={{ marginBottom: 50 }}>Cronologia</Reveal>
          {timeline.map(({ yr, title, body }, i) => (
            <Reveal key={yr} delay={i % 3} className="tl-row">
              <div className="yr">{yr}</div>
              <div className="ttl">{title}</div>
              <div className="body">{body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
