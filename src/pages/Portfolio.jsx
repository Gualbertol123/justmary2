import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Portfolio.css";

const photos = [
  { id: 1, photo: "ph-photo-3", label: "Villa del Balbianello — cerimonia", span: "wide" },
  { id: 2, photo: "ph-photo-2", label: "Varenna — ritratto" },
  { id: 3, photo: "ph-photo-8", label: "Dolomiti — altipiano" },
  { id: 4, photo: "ph-photo-5", label: "Sirmione — tramonto" },
  { id: 5, photo: "ph-photo-7", label: "Val d'Orcia — cipressi", span: "tall" },
  { id: 6, photo: "ph-photo-1", label: "Bellagio — terrazza" },
  { id: 7, photo: "ph-photo-4", label: "Como — sera" },
  { id: 8, photo: "ph-photo-6", label: "Tremezzo — mattina" },
  { id: 9, photo: "ph-photo-3", label: "Cernobbio — villa" },
];

export default function Portfolio({ t }) {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Ogni immagine"
        titleAccent="è una promessa mantenuta."
        lede="Una selezione di momenti recenti. Ogni matrimonio ha una luce diversa — è questo che mi fa tornare ogni stagione."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="portfolio-grid">
            {photos.map(({ id, photo, label, span }) => (
              <Reveal key={id} className={`portfolio-tile${span ? ` portfolio-tile--${span}` : ""}`}>
                <div className={`ph ${photo} ph-grain portfolio-img`}>
                  <div className="ph-label">{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ marginTop: 60, textAlign: "center" }}>
            <a href="#" className="btn">{t("cta.all")}</a>
          </Reveal>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
