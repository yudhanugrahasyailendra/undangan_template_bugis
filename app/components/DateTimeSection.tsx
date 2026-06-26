// Section Waktu & Tempat
export default function DateTimeSection() {
  return (
    <section id="datetime">
      <div className="fade-up">
        <p className="section-eyebrow">Waktu &amp; Tempat</p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 12,
            margin: "8px 0 0",
          }}
        >
          <span style={{ width: 40, height: 1, background: "rgba(201,162,39,0.3)", display: "inline-block" }} />
          <span style={{ color: "var(--gold)", fontSize: 10 }}>◆</span>
          <span style={{ width: 40, height: 1, background: "rgba(201,162,39,0.3)", display: "inline-block" }} />
        </div>

        <div className="datetime-grid" style={{ marginTop: 28 }}>
          <div className="dt-block">
            <div className="dt-icon">📅</div>
            <div className="dt-label">Tanggal</div>
            <div className="dt-value">
              Sabtu<br />14 Feb 2026
            </div>
            <div className="dt-sub">14 Sya&apos;ban 1447 H</div>
          </div>
          <div className="datetime-sep" />
          <div className="dt-block">
            <div className="dt-icon">📍</div>
            <div className="dt-label">Tempat</div>
            <div className="dt-value">
              Gedung Graha<br />Sawerigading
            </div>
            <div className="dt-sub">
              Jl. Andi Pangeran<br />Makassar
            </div>
          </div>
        </div>

        <div className="akad-resepsi">
          <div className="event-card">
            <div className="event-type">◆ Akad Nikah</div>
            <div className="event-time">
              08.00 – 10.00<br />
              <span style={{ fontSize: 11, opacity: 0.6 }}>WITA</span>
            </div>
          </div>
          <div className="event-card">
            <div className="event-type">◆ Resepsi</div>
            <div className="event-time">
              11.00 – 15.00<br />
              <span style={{ fontSize: 11, opacity: 0.6 }}>WITA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
