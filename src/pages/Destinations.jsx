import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Destinations.css";

const dests = [
  {
    id: "como", num: "/01 — Lombardia", title: "Lago di Como", sub: "La sponda di casa.",
    photo: "ph-photo-3",
    p1: "Sono nata qui. Conosco le ville per nome e i giardinieri per cognome. Bellagio, Varenna, Tremezzo: ogni paese ha una luce sua. La mattina, presto, prima che arrivino i battelli, è il momento per la cerimonia.",
    p2: "Le ville storiche aprono per matrimoni privati con tre o sei mesi di anticipo. Per settembre e ottobre — i più richiesti — serve molto più tempo.",
    season: "Maggio — Ottobre", capacity: "10 — 200 ospiti",
    label: "Villa lacustre — terrazza al tramonto",
  },
  {
    id: "garda", num: "/02 — Veneto e Trentino", title: "Lago di Garda", sub: "Dove il nord incontra l'oliveto.",
    photo: "ph-photo-5",
    p1: "Sirmione e la sponda bresciana hanno la luce più calda del nord Italia. Limoneti, ulivi secolari, un'aria che ricorda già il sud. Per chi vuole un matrimonio mediterraneo senza scendere troppo in giù.",
    p2: "Ottime soluzioni per gruppi medi (40 — 100 ospiti) con relais e dimore d'epoca che ospitano anche il pernotto.",
    season: "Aprile — Ottobre", capacity: "20 — 150 ospiti",
    label: "Limoneto — luce di tarda mattina",
  },
  {
    id: "tuscany", num: "/03 — Toscana", title: "Toscana", sub: "Cipressi, pietra, una cena che dura tre ore.",
    photo: "ph-photo-7",
    p1: "Val d'Orcia, Chianti, Maremma. Lavoro con quattro tenute fidate, tutte con cucina propria. La logistica è semplice: aeroporto Firenze o Pisa, una macchina, una strada bianca, e si arriva.",
    p2: "Perfetta per coppie che vogliono ospitare gli amici per un weekend intero — venerdì rehearsal, sabato cerimonia, domenica brunch sotto un olmo.",
    season: "Maggio — Settembre", capacity: "30 — 180 ospiti",
    label: "Tenuta toscana — cipressi all'alba",
  },
  {
    id: "dolomites", num: "/04 — Alto Adige", title: "Dolomiti", sub: "Per chi sceglie l'altezza.",
    photo: "ph-photo-8",
    p1: "Passo Sella, Alpe di Siusi, Val Gardena. Cerimonie in alta quota — una cabinovia, un prato, le Tre Cime davanti. Coppie alpiniste, fotografi che amano la luce alpina.",
    p2: "Stagione corta ma intensa: tre mesi pieni. Logistica più complessa, dunque massimo cinquanta ospiti, e tutto deve essere pianificato con dodici mesi di anticipo.",
    season: "Luglio — Settembre", capacity: "10 — 50 ospiti",
    label: "Dolomiti — alba sul prato d'alta quota",
  },
];

export default function DestinationsPage({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t("dest.eyebrow")}
        title="Quattro paesaggi."
        titleAccent="Una sola Italia che vi sceglierà."
        lede="Lavoro principalmente sul Lago di Como, ma le coppie che organizzo mi portano spesso altrove. Ecco i territori dove conosco le persone giuste, le luci giuste, i venti del pomeriggio."
      />

      <section>
        <div className="wrap">
          {dests.map(({ id, num, title, sub, photo, p1, p2, season, capacity, label }, i) => (
            <article key={id} className="dest" id={id}>
              <Reveal className="dest-text">
                <div className="num">{num}</div>
                <h2>{title}</h2>
                <div className="sub">{sub}</div>
                <p>{p1}</p>
                <p>{p2}</p>
                <div className="dest-meta">
                  <div><div className="k">Stagione</div><div className="v">{season}</div></div>
                  <div><div className="k">Capienza</div><div className="v">{capacity}</div></div>
                </div>
              </Reveal>
              <Reveal delay={1}>
                <div className={`dest-img ph ${photo} ph-grain`}>
                  <div className="ph-label">{label}</div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="map-quote">
        <div className="wrap">
          <Reveal as="q">Ogni territorio ha il suo tempo. Il mio compito è farvelo riconoscere.</Reveal>
          <Reveal delay={1} as="cite">— Mary</Reveal>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="wrap">
          <Reveal as="h2" style={{ fontStyle: "italic" }}>Quale paesaggio vi assomiglia?</Reveal>
          <Reveal delay={1} style={{ marginTop: 30 }}>
            <a href="#" className="btn primary">Parliamone</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
