// Section Lokasi & Google Maps
export default function LokasiSection() {
  return (
    <section id="lokasi">
      <div className="fade-up">
        <p className="section-eyebrow" style={{ color: "rgba(201,162,39,0.75)" }}>
          Lokasi Acara
        </p>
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

        <h3 className="venue-name" style={{ marginTop: 20 }}>Gedung Graha Sawerigading</h3>
        <p className="venue-address">
          Jl. Andi Pangeran Pettarani No. 68,<br />
          Makassar, Sulawesi Selatan 90222
        </p>

        {/* Placeholder peta – ganti src iframe dengan embed Google Maps nyata */}
        <div className="maps-frame">
          <div className="maps-placeholder">
            <span className="map-icon">🗺️</span>
            <span style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>
              Google Maps
            </span>
            <span style={{ fontSize: 11, opacity: 0.6 }}>Ganti dengan embed iframe Google Maps</span>
          </div>
          {/*
            Contoh embed Google Maps:
            <iframe
              src="https://maps.google.com/maps?q=Makassar&output=embed"
              allowFullScreen
              loading="lazy"
            />
          */}
        </div>

        <a
          href="https://maps.google.com/?q=Makassar+Sulawesi+Selatan"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-maps"
        >
          📍 &nbsp; Buka di Google Maps
        </a>
      </div>
    </section>
  );
}
