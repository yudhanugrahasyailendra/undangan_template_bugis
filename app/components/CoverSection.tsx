// Section Cover – halaman pertama undangan
import Divider from "./Divider";

export default function CoverSection() {
  return (
    <section id="cover">
      <div className="cover-content">
        <p className="bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</p>

        {/* Sulawesi/Bugis ornament SVG – motif Lipa' Sabbe */}
        <div className="cover-ornament-top">
          <svg viewBox="0 0 220 90" xmlns="http://www.w3.org/2000/svg" fill="none">
            <line x1="10" y1="45" x2="210" y2="45" stroke="#C9A227" strokeWidth="0.5" strokeDasharray="2,4" />
            <polygon points="110,10 130,45 110,80 90,45" fill="none" stroke="#C9A227" strokeWidth="1" />
            <polygon points="110,20 124,45 110,70 96,45" fill="rgba(201,162,39,0.12)" stroke="#C9A227" strokeWidth="0.5" />
            {/* Left side motif */}
            <polygon points="50,30 64,45 50,60 36,45" fill="none" stroke="#C9A227" strokeWidth="0.8" />
            <polygon points="50,38 57,45 50,52 43,45" fill="rgba(201,162,39,0.2)" stroke="none" />
            {/* Right side motif */}
            <polygon points="170,30 184,45 170,60 156,45" fill="none" stroke="#C9A227" strokeWidth="0.8" />
            <polygon points="170,38 177,45 170,52 163,45" fill="rgba(201,162,39,0.2)" stroke="none" />
            {/* Decorative dots */}
            <circle cx="10" cy="45" r="2" fill="#C9A227" />
            <circle cx="210" cy="45" r="2" fill="#C9A227" />
            <circle cx="80" cy="45" r="1.5" fill="rgba(201,162,39,0.5)" />
            <circle cx="140" cy="45" r="1.5" fill="rgba(201,162,39,0.5)" />
          </svg>
        </div>

        <p className="cover-label">Undangan Pernikahan</p>

        <h1 className="cover-title">Mappabotting</h1>
        <p className="cover-subtitle">Walimatul &apos;Ursy</p>

        {/* Mini divider */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
            margin: "20px 0",
          }}
        >
          <span style={{ width: 40, height: 1, background: "rgba(201,162,39,0.4)", display: "inline-block" }} />
          <span style={{ color: "var(--gold)", fontSize: 10 }}>◆</span>
          <span style={{ width: 40, height: 1, background: "rgba(201,162,39,0.4)", display: "inline-block" }} />
        </div>

        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            color: "rgba(250,243,224,0.7)",
            fontSize: 13,
            lineHeight: 1.9,
            maxWidth: 280,
            margin: "0 auto 28px",
          }}
        >
          Dengan penuh kebahagiaan dan rasa syukur,<br />
          kami mengundang Bapak/Ibu/Saudara/i<br />
          untuk hadir menyaksikan pernikahan kami
        </p>

        <div className="cover-date-badge">Sabtu, 14 Februari 2026</div>
      </div>

      <p className="cover-scroll-hint">▼ &nbsp; Gulir ke bawah</p>
    </section>
  );
}
