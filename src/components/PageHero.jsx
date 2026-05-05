import Reveal from "./Reveal";
import "./PageHero.css";

export default function PageHero({ eyebrow, title, titleAccent, lede }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {eyebrow && <Reveal className="eyebrow">{eyebrow}</Reveal>}
        {title && <Reveal delay={1} as="h1" style={{ fontStyle: "italic" }}>{title}</Reveal>}
        {titleAccent && <Reveal delay={2} as="h1" style={{ fontStyle: "italic", color: "var(--accent)" }}>{titleAccent}</Reveal>}
        {lede && <Reveal delay={3} as="p" className="lede" style={{ maxWidth: "60ch", marginTop: 40 }}>{lede}</Reveal>}
      </div>
    </section>
  );
}
