import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Visit.css";

const cards = [
  { key: "fly", icon: "✈", titleKey: "visit.fly.title", bodyKey: "visit.fly.body" },
  { key: "stay", icon: "⌂", titleKey: "visit.stay.title", bodyKey: "visit.stay.body" },
  { key: "eat", icon: "◇", titleKey: "visit.eat.title", bodyKey: "visit.eat.body" },
  { key: "see", icon: "○", titleKey: "visit.see.title", bodyKey: "visit.see.body" },
];

const itinerary = [
  { day: "Giorno 1", title: "Arrivo e benvenuto", body: "Vi vengo a prendere all'aeroporto. Check-in in hotel, cena in una trattoria lacustre. Nessun programma — solo il lago e un buon bicchiere." },
  { day: "Giorno 2", title: "Location e fornitori", body: "Mattina: sopralluogo in due o tre location. Pomeriggio: incontro con il fioraio, visita al catering. Sera: aperitivo sul lungolago." },
  { day: "Giorno 3", title: "Dettagli e arrivederci", body: "Colazione con la lista decisioni. Confronto sul budget. Tempo libero per Bellagio o Varenna. Transfer per l'aeroporto." },
];

export default function Visit({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t("visit.eyebrow")}
        title={t("visit.title")}
        titleAccent={t("visit.title2")}
        lede={t("visit.lede")}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="visit-cards">
            {cards.map(({ key, icon, titleKey, bodyKey }, i) => (
              <Reveal key={key} delay={i} className="visit-card">
                <div className="visit-icon">{icon}</div>
                <h4>{t(titleKey)}</h4>
                <p>{t(bodyKey)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="itinerary">
        <div className="wrap">
          <Reveal className="eyebrow" style={{ marginBottom: 50 }}>Tre giorni tipo</Reveal>
          {itinerary.map(({ day, title, body }, i) => (
            <Reveal key={day} delay={i} className="itin-row">
              <div className="itin-day">{day}</div>
              <div className="itin-title">{title}</div>
              <p className="itin-body">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="wrap">
          <Reveal as="h2" style={{ fontStyle: "italic" }}>Quando volete venire?</Reveal>
          <Reveal delay={1} as="p" style={{ margin: "20px auto 32px" }}>
            Scrivetemi e organizziamo la visita insieme. Senza impegno.
          </Reveal>
          <Reveal delay={2}><Link to="/contact" className="btn primary">{t("cta.inquire")}</Link></Reveal>
        </div>
      </section>
    </>
  );
}
