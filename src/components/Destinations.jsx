import Reveal from "./Reveal";
import "./Destinations.css";

const tiles = [
  { id: "como", num: "/01 · LC", name: "Lago di Como", photo: "ph-photo-3" },
  { id: "garda", num: "/02 · BS / VR", name: "Lago di Garda", photo: "ph-photo-5" },
  { id: "tuscany", num: "/03 · SI / FI", name: "Toscana", photo: "ph-photo-7" },
  { id: "dolomites", num: "/04 · BZ / TN", name: "Dolomiti", photo: "ph-photo-8" },
];

export default function Destinations({ t }) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="dest-header">
          <div>
            <div className="eyebrow">{t("home.dest.eyebrow")}</div>
            <h2 style={{ marginTop: 16, fontStyle: "italic" }}>{t("home.dest.title")}</h2>
          </div>
          <a href="#" className="link-arrow"><span>{t("cta.discover")}</span> <span>→</span></a>
        </Reveal>
        <div className="dest-grid">
          {tiles.map(({ id, num, name, photo }, i) => (
            <Reveal key={id} delay={i} as="a" href={`#${id}`} className="dest-tile">
              <div className={`ph-fill ${photo} ph-grain`} />
              <div className="meta">
                <div className="num">{num}</div>
                <h3>{name}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
