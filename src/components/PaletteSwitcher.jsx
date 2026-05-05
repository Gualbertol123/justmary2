import { useState, useEffect } from "react";
import "./PaletteSwitcher.css";

const palettes = ["cream", "ink", "rosa"];

export default function PaletteSwitcher() {
  const [active, setActive] = useState(() => localStorage.getItem("jm.pal") || "cream");

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", active);
    localStorage.setItem("jm.pal", active);
  }, [active]);

  return (
    <div className="palette-panel">
      <span className="label">Palette</span>
      {palettes.map(p => (
        <button
          key={p}
          className={`palette-swatch${active === p ? " active" : ""}`}
          data-pal={p}
          title={p.charAt(0).toUpperCase() + p.slice(1)}
          onClick={() => setActive(p)}
        />
      ))}
    </div>
  );
}
