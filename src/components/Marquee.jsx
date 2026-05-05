import "./Marquee.css";

const locations = ["Lake Como", "Bellagio", "Varenna", "Cernobbio", "Tremezzo", "Mandello", "Lake Garda", "Sirmione", "Toscana", "Dolomiti"];

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map(i => (
          <span key={i}>
            {locations.map((loc, j) => (
              <span key={j}>{loc} <span className="dot" /></span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
