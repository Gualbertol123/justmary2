import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import "./Styles.css";

const styles = [
  {
    num: "/01", title: "Civile",
    p1: "Davanti al sindaco o un suo delegato. Valida giuridicamente in Italia e nei paesi UE. Sedi consentite: comuni, ville comunali, alcune ville private convenzionate.",
    p2: "È la scelta più diffusa per le coppie italiane non religiose, e per le coppie internazionali che vogliono che il matrimonio sia legale già al rientro a casa.",
    meta: [{ k: "Durata cerimonia", v: "25 — 35 min" }, { k: "Pratiche", v: "8 settimane" }],
  },
  {
    num: "/02", title: "Religiosa",
    p1: "Cattolica con effetti civili (concordataria), o di altre confessioni cristiane. Si svolge in chiesa o in luoghi di culto autorizzati. Richiede catechesi prematrimoniale per i cattolici.",
    p2: "Le chiese del Lago di Como — alcune del XII secolo — sono splendide ma piccole: pensate a un massimo di novanta ospiti.",
    meta: [{ k: "Durata cerimonia", v: "45 — 60 min" }, { k: "Pratiche", v: "3 — 6 mesi" }],
  },
  {
    num: "/03", title: "Simbolica",
    p1: "Senza valore legale. Ma anche senza vincoli: si può fare ovunque, in qualsiasi lingua, con qualsiasi rito. Un amico officia, voi scrivete le promesse, scegliete musica e ordine.",
    p2: "Adatta a chi si è già sposato civilmente in patria, o a chi cerca un rito personale, laico, costruito su misura. La preferita dalle coppie americane in destination.",
    meta: [{ k: "Durata cerimonia", v: "Su misura" }, { k: "Pratiche", v: "Nessuna" }],
  },
  {
    num: "/04", title: "Elopement",
    p1: "Solo voi due, oppure fino a venti ospiti. Cerimonia (di qualsiasi tipo), cena, fotografo, una notte in un bel posto. Il matrimonio ridotto al suo nucleo essenziale.",
    p2: "Sempre più richiesto da coppie sopra i quarant'anni e da coppie internazionali che hanno già fatto un matrimonio \"grande\" e vogliono un'esperienza diversa.",
    meta: [{ k: "Ospiti", v: "2 — 20" }, { k: "Durata totale", v: "1 — 2 giorni" }],
  },
];

const docs = [
  { dt: "Nulla osta", dd: "Rilasciato dal consolato del paese di provenienza. Validità sei mesi. Il documento più importante." },
  { dt: "Atto di nascita", dd: "Recente (entro sei mesi), apostillato. Tradotto da traduttore giurato in Italia." },
  { dt: "Documento d'identità", dd: "Passaporto in corso di validità per entrambi gli sposi." },
  { dt: "Stato libero", dd: "Richiesto in alcuni casi (precedenti matrimoni, divorzi, vedovanza). Anche questo apostillato." },
  { dt: "Testimoni", dd: "Due per la cerimonia. Se non li avete, ve li trovo io — in italiano o nella vostra lingua." },
];

export default function StylesPage({ t }) {
  return (
    <>
      <PageHero
        eyebrow="Cerimonie"
        title="Cinque modi"
        titleAccent="di dirsi sì."
        lede="In Italia un matrimonio può avere forme legali diverse. Ognuna ha un suo ritmo, una sua liturgia, una sua burocrazia. Eccole, in ordine di richiesta."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="styles-grid">
            {styles.map(({ num, title, p1, p2, meta }, i) => (
              <Reveal key={num} delay={i % 2} className="style-card">
                <div className="num">{num}</div>
                <h3>{title}</h3>
                <p>{p1}</p>
                <p>{p2}</p>
                <div className="meta">
                  {meta.map(({ k, v }) => (
                    <div key={k}><div className="k">{k}</div><div className="v">{v}</div></div>
                  ))}
                </div>
              </Reveal>
            ))}
            <Reveal className="style-card style-card--wide">
              <div className="num">/05</div>
              <h3>Destination wedding completo</h3>
              <p>Per coppie che vivono altrove e portano in Italia familiari e amici per tre o quattro giorni. Welcome dinner il giovedì, cerimonia il sabato, brunch e gita la domenica. La logistica è la metà del lavoro: io me ne occupo.</p>
              <div className="meta meta--three">
                <div><div className="k">Durata evento</div><div className="v">3 — 4 giorni</div></div>
                <div><div className="k">Ospiti</div><div className="v">30 — 200</div></div>
                <div><div className="k">Pianificazione</div><div className="v">12 — 18 mesi</div></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="legal">
        <div className="wrap">
          <div className="legal-grid">
            <Reveal>
              <div className="eyebrow">Burocrazia</div>
              <h3 style={{ marginTop: 16 }}>Sposarsi in Italia da stranieri.</h3>
              <p style={{ marginTop: 24 }}>Ecco i documenti che richiedo, in ordine di urgenza. Ne traduco e legalizzo io quanto serve.</p>
            </Reveal>
            <Reveal delay={1} as="dl">
              {docs.map(({ dt, dd }) => (
                <>
                  <dt key={`dt-${dt}`}>{dt}</dt>
                  <dd key={`dd-${dt}`}>{dd}</dd>
                </>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="wrap">
          <Reveal as="h2" style={{ fontStyle: "italic" }}>Non sapete ancora quale forma scegliere?</Reveal>
          <Reveal delay={1} as="p" style={{ margin: "20px auto 32px" }}>Decidiamo insieme. È la prima domanda che faccio.</Reveal>
          <Reveal delay={2}><a href="#" className="btn primary">Iniziamo</a></Reveal>
        </div>
      </section>
    </>
  );
}
