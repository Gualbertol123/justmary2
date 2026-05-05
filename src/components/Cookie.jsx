import { useState, useEffect } from "react";
import "./Cookie.css";

export default function Cookie() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("jm.cookie") === "1") return;
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  function dismiss() {
    localStorage.setItem("jm.cookie", "1");
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <div className="cookie show">
      <p>Questo sito utilizza cookie tecnici. Continuando a navigare ne accetti l&apos;uso.</p>
      <div className="row">
        <button className="primary" onClick={dismiss}>Accetto</button>
        <button onClick={dismiss}>Rifiuto</button>
      </div>
    </div>
  );
}
