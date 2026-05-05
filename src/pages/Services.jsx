import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Services.css";

const services = [
  {
    num: "/01", titleKey: "home.s1.title", bodyKey: "home.s1.body",
    price: "12 mesi · da € 12.000",
    items: ["Ricerca location","Selezione fornitori","Concept di design","Mood board e palette","Logistica trasferte","Calendario di pagamenti","Coordinamento il giorno","Galleria post-evento"],
  },
  {
    num: "/02", titleKey: "home.s2.title", bodyKey: "home.s2.body",
    price: "Internazionale · da € 15.000",
    items: ["Pratiche legali e consolari","Traduzione documenti","Sopralluoghi virtuali","Visita di tre giorni","Trasferte ospiti","Concierge ospiti","Translation on-site","Supporto burocratico"],
  },
  {
    num: "/03", titleKey: "home.s3.title", bodyKey: "home.s3.body",
    price: "6 — 20 ospiti · da € 6.000",
    items: ["Cerimonia simbolica o civile","Officiante","Bouquet e boutonnière","Fotografo","Cena per pochi","Hotel selezionato"],
  },
  {
    num: "/04", titleKey: "home.s4.title", bodyKey: "home.s4.body",
    price: "1 giorno · da € 2.500",
    items: ["Briefing con i fornitori","Ronde tecnica giorno-prima","Direzione cerimonia","Cronoprogramma","Gestione imprevisti","Chiusura con la coppia"],
  },
];

const process = [
  { n: "/01", title: "Ascolto", body: "Una telefonata di trenta minuti. Voi parlate, io prendo appunti." },
  { n: "/02", title: "Proposta", body: "Mood board, due o tre location, prima stima di budget." },
  { n: "/03", title: "Costruzione", body: "Fornitori, contratti, design. Riunione mensile in italiano o inglese." },
  { n: "/04", title: "Il giorno", body: "Ci sono io. Sempre. Dall'alba alle ultime stelle." },
];

export default function Services({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t("services.eyebrow")}
        title={t("services.title")}
        titleAccent={t("services.title2")}
        lede={t("services.lede")}
      />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          {services.map(({ num, titleKey, bodyKey, price, items }) => (
            <Reveal key={num} className="svc-block">
              <div className="num">{num}</div>
              <div>
                <h2>{t(titleKey)}</h2>
                <div className="price">{price}</div>
              </div>
              <div>
                <p className="body">{t(bodyKey)}</p>
                <ul>
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <Reveal className="eyebrow">Processo</Reveal>
          <Reveal delay={1} as="h2" style={{ fontStyle: "italic", marginTop: 16 }}>
            Quattro tappe, sempre nello stesso ordine.
          </Reveal>
          <div className="process-grid">
            {process.map(({ n, title, body }, i) => (
              <Reveal key={n} delay={i} className="process-step">
                <div className="n">{n}</div>
                <h4>{title}</h4>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA t={t} />
    </>
  );
}
