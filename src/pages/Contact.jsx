import { useState } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import "./Contact.css";

function Field({ label, id, type = "text", required, as: Tag = "input", children, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {Tag === "input" ? (
        <input id={id} type={type} required={required} {...rest} />
      ) : (
        <textarea id={id} required={required} {...rest} />
      )}
      <span className="err-msg" />
    </div>
  );
}

export default function Contact({ t }) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const errs = {};
    if (!fd.get("name")) errs.name = t("contact.f.req");
    if (!fd.get("email")) errs.email = t("contact.f.req");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fd.get("email"))) errs.email = t("contact.f.bademail");
    if (!fd.get("message")) errs.message = t("contact.f.req");
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        titleAccent={t("contact.title2")}
        lede={t("contact.lede")}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-layout">

            {sent ? (
              <div className="contact-thanks">
                <h2 style={{ fontStyle: "italic" }}>{t("contact.thanks.title")}</h2>
                <p style={{ marginTop: 20 }}>{t("contact.thanks.body")}</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`field${errors.name ? " error" : ""}`}>
                    <label htmlFor="name">{t("contact.f.name")}</label>
                    <input id="name" name="name" type="text" required />
                    <span className="err-msg">{errors.name || ""}</span>
                  </div>
                  <div className={`field${errors.email ? " error" : ""}`}>
                    <label htmlFor="email">{t("contact.f.email")}</label>
                    <input id="email" name="email" type="email" required />
                    <span className="err-msg">{errors.email || ""}</span>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="phone">{t("contact.f.phone")}</label>
                    <input id="phone" name="phone" type="tel" />
                    <span className="err-msg" />
                  </div>
                  <div className="field">
                    <label htmlFor="date">{t("contact.f.date")}</label>
                    <input id="date" name="date" type="text" />
                    <span className="err-msg" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="guests">{t("contact.f.guests")}</label>
                    <input id="guests" name="guests" type="text" />
                    <span className="err-msg" />
                  </div>
                  <div className="field">
                    <label htmlFor="where">{t("contact.f.where")}</label>
                    <input id="where" name="where" type="text" />
                    <span className="err-msg" />
                  </div>
                </div>
                <div className={`field${errors.message ? " error" : ""}`}>
                  <label htmlFor="message">{t("contact.f.msg")}</label>
                  <textarea id="message" name="message" rows={5} required />
                  <span className="err-msg">{errors.message || ""}</span>
                </div>
                <button type="submit" className="btn primary">{t("contact.f.send")}</button>
              </form>
            )}

            <aside className="contact-aside">
              <div className="aside-block">
                <div className="eyebrow">{t("contact.studio")}</div>
                <p style={{ marginTop: 16, whiteSpace: "pre-line" }}>{t("contact.studio.addr")}</p>
              </div>
              <div className="aside-block">
                <div className="eyebrow">{t("contact.hours")}</div>
                <p style={{ marginTop: 16, whiteSpace: "pre-line" }}>{t("contact.hours.body")}</p>
              </div>
              <div className="aside-block">
                <div className="eyebrow">{t("contact.phone")}</div>
                <p style={{ marginTop: 16 }}>+39 333 1234567</p>
              </div>
              <div className="aside-block">
                <div className="eyebrow">{t("contact.email")}</div>
                <p style={{ marginTop: 16 }}>ciao@justmary.it</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
