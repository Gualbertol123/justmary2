import Reveal from "./Reveal";
import "./Testimonials.css";

export default function Testimonials({ t }) {
  return (
    <section className="testi">
      <div className="wrap">
        <div className="eyebrow">{t("home.testi.eyebrow")}</div>
        <div className="testi-grid">
          <Reveal>
            <div className="testi-quote">{t("home.testi.q1")}</div>
            <div className="testi-attr">{t("home.testi.a1")}</div>
          </Reveal>
          <Reveal delay={2}>
            <div className="testi-quote">{t("home.testi.q2")}</div>
            <div className="testi-attr">{t("home.testi.a2")}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
