import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { langNames, supported } from "../data/translations";
import "./Header.css";

export default function Header({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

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

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    ["nav.home", "/"],
    ["nav.about", "/about"],
    ["nav.services", "/services"],
    ["nav.destinations", "/destinations"],
    ["nav.styles", "/styles"],
    ["nav.stories", "/stories"],
    ["nav.portfolio", "/portfolio"],
    ["nav.visit", "/visit"],
  ];

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap">
          <Link className="brand" to="/"><span>Just Mary</span><sup>EST. 2009</sup></Link>
          <nav className="nav">
            {navLinks.map(([key, to]) => (
              <Link
                key={key}
                to={to}
                className={location.pathname === to ? "active" : ""}
              >
                {t(key)}
              </Link>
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
            <Link to="/contact" className="btn cta-mini">{t("cta.inquire")}</Link>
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
        {[...navLinks, ["nav.contact", "/contact"]].map(([key, to]) => (
          <Link
            key={key}
            to={to}
            className={location.pathname === to ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {t(key)}
          </Link>
        ))}
      </nav>
    </>
  );
}
