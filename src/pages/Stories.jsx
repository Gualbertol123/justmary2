import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Stories.css";

const stories = [
  { id: 1, couple: "Lucia & Anders", location: "Villa del Balbianello", date: "Settembre 2024", photo: "ph-photo-3", tag: "Destination" },
  { id: 2, couple: "Naomi & David", location: "Bellagio", date: "Giugno 2024", photo: "ph-photo-5", tag: "Elopement" },
  { id: 3, couple: "Sofia & Marco", location: "Varenna", date: "Luglio 2024", photo: "ph-photo-1", tag: "Full planning" },
  { id: 4, couple: "Emma & Thomas", location: "Tremezzo", date: "Maggio 2024", photo: "ph-photo-7", tag: "Destination" },
  { id: 5, couple: "Chiara & Luca", location: "Val d'Orcia", date: "Settembre 2023", photo: "ph-photo-8", tag: "Full planning" },
  { id: 6, couple: "Anna & James", location: "Sirmione", date: "Ottobre 2023", photo: "ph-photo-6", tag: "Elopement" },
];

export default function Stories({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t("stories.eyebrow")}
        title={t("stories.title")}
        titleAccent={t("stories.title2")}
        lede={t("stories.lede")}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="stories-grid">
            {stories.map(({ id, couple, location, date, photo, tag }, i) => (
              <Reveal key={id} delay={i % 3} as="a" href="#" className="story-card">
                <div className={`story-img ph ${photo} ph-grain`}>
                  <span className="story-tag">{tag}</span>
                </div>
                <div className="story-meta">
                  <h3>{couple}</h3>
                  <div className="story-info">
                    <span>{location}</span>
                    <span className="dot-sep">·</span>
                    <span>{date}</span>
                  </div>
                  <span className="link-arrow" style={{ marginTop: 16 }}>
                    <span>{t("cta.read")}</span> <span>→</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
