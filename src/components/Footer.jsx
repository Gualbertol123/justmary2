import "./Footer.css";

export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ fontSize: 32 }}><span>Just Mary</span><sup>EST. 2009</sup></div>
            <p style={{ marginTop: 16, fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 18, maxWidth: "28ch" }}>
              {t("footer.tag")}
            </p>
          </div>
          <div>
            <h5>{t("footer.studio")}</h5>
            <ul>
              <li>Via Statale 12</li>
              <li>23826 Mandello del Lario (LC)</li>
              <li>Italia</li>
              <li style={{ marginTop: 14 }}>+39 333 1234567</li>
              <li>ciao@justmary.it</li>
            </ul>
          </div>
          <div>
            <h5>{t("footer.explore")}</h5>
            <ul>
              {["nav.about","nav.services","nav.destinations","nav.styles","nav.stories","nav.portfolio","nav.visit"].map(k => (
                <li key={k}><a href="#">{t(k)}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>{t("footer.connect")}</h5>
            <ul>
              <li><a href="#">{t("nav.contact")}</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Pinterest</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-mark">Just Mary</div>
        <div className="footer-bottom">
          <span>{t("footer.copy")}</span>
          <span>
            <a href="#">{t("footer.privacy")}</a> · <a href="#">{t("footer.cookies")}</a> · <a href="#">{t("footer.imprint")}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
