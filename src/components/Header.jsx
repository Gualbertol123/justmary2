import { useState, useEffect } from "react";
import { langNames, supported } from "../data/translations";
import "./Header.css";

export default function Header({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setLangOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const navLinks = [
    ["nav.home", "#"], ["nav.about", "#"], ["nav.services", "#"],
    ["nav.destinations", "#"], ["nav.styles", "#"], ["nav.stories", "#"],
    ["nav.portfolio", "#"], ["nav.visit", "#"],
  ];

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap">
          <a className="brand" href="#"><span>Just Mary</span><sup>EST. 2009</sup></a>
          <nav className="nav">
            {navLinks.map(([key, href], i) => (
              <a key={key} href={href} className={i === 0 ? "active" : ""}>{t(key)}</a>
            ))}
          </nav>
          <div className="header-right">
            <div className={`lang-switcher${langOpen ? " open" : ""}`}>
              <button
                className="lang-current"
                onClick={(e) => { e.stopPropagation(); setLangOpen(v => !v); }}
              >
                <span className="label">{lang.toUpperCase()}</span>
                <span className="chev" />
              </button>
              <div className="lang-menu">
                {supported.map(l => (
                  <button
                    key={l}
                    data-lang={l}
                    className={l === lang ? "active" : ""}
                    onClick={(e) => { e.stopPropagation(); setLang(l); setLangOpen(false); }}
                  >
                    <span>{langNames[l]}</span>
                    <span className="code">{l.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
            <a href="#" className="btn cta-mini">{t("cta.inquire")}</a>
            <button
              className={`menu-toggle${menuOpen ? " open" : ""}`}
              aria-label="Menu"
              onClick={() => setMenuOpen(v => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-nav${menuOpen ? " open" : ""}`}>
        {[...navLinks, ["nav.contact", "#"]].map(([key, href]) => (
          <a key={key} href={href} onClick={() => setMenuOpen(false)}>{t(key)}</a>
        ))}
      </nav>
    </>
  );
}
