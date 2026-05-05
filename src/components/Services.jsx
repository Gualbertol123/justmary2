import Reveal from "./Reveal";
import "./Services.css";

export default function Services({ t }) {
  const services = [
    { num: "/01", titleKey: "home.s1.title", bodyKey: "home.s1.body", meta: "12 mesi · ∞ dettagli" },
    { num: "/02", titleKey: "home.s2.title", bodyKey: "home.s2.body", meta: "EN · DE · FR" },
    { num: "/03", titleKey: "home.s3.title", bodyKey: "home.s3.body", meta: "6 — 20 ospiti" },
    { num: "/04", titleKey: "home.s4.title", bodyKey: "home.s4.body", meta: "1 giorno" },
  ];

  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="svc-header">
          <div>
            <div className="eyebrow">{t("home.services.eyebrow")}</div>
            <h2 style={{ marginTop: 16, fontStyle: "italic" }}>{t("home.services.title")}</h2>
          </div>
          <a href="#" className="link-arrow"><span>{t("cta.discover")}</span> <span>→</span></a>
        </Reveal>
        <div className="svc-index">
          {services.map(({ num, titleKey, bodyKey, meta }, i) => (
            <Reveal key={num} delay={i} as="a" href="#" className="svc-row">
              <span className="num">{num}</span>
              <span className="name">{t(titleKey)}</span>
              <span className="body">{t(bodyKey)}</span>
              <span className="meta">{meta}</span>
              <span className="arr">→</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
