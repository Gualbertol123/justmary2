import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import "./CTA.css";

export default function CTA({ t }) {
  return (
    <section className="home-cta">
      <div className="wrap">
        <Reveal className="accent-rule">A presto</Reveal>
        <Reveal delay={1} as="h2" style={{ marginTop: 24 }}>{t("home.cta.title")}</Reveal>
        <Reveal delay={2} as="p">{t("home.cta.sub")}</Reveal>
        <Reveal delay={3}>
          <Link to="/contact" className="btn primary">{t("cta.inquire")}</Link>
        </Reveal>
      </div>
    </section>
  );
}
