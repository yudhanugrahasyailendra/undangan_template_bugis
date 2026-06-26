// Section Nama Mempelai
import Divider from "./Divider";

export default function CoupleSection() {
  return (
    <section id="couple">
      <div className="fade-up">
        <p className="section-eyebrow">Mempelai</p>
        <Divider />

        <div className="couple-wrap" style={{ marginTop: 32 }}>
          {/* Pria */}
          <div className="person">
            <div className="photo-placeholder">👤</div>
            <h2 className="person-name">Ahmad Firdaus</h2>
            <p className="person-full">Ahmad Firdaus bin H. Abdullah Syam</p>
            <p className="person-parents">
              Putra pertama dari<br />
              Bapak H. Abdullah Syam &amp; Ibu Hj. Rahmawati<br />
              <em style={{ fontSize: "10.5px", color: "#a07848" }}>Kel. Bontobaru, Kab. Bone</em>
            </p>
          </div>

          <p className="couple-ampersand">&amp;</p>

          {/* Wanita */}
          <div className="person">
            <div className="photo-placeholder">👤</div>
            <h2 className="person-name">Nur Aisyah</h2>
            <p className="person-full">Nur Aisyah binti Drs. H. Muh. Saleh</p>
            <p className="person-parents">
              Putri kedua dari<br />
              Bapak Drs. H. Muh. Saleh &amp; Ibu Hj. Suriani<br />
              <em style={{ fontSize: "10.5px", color: "#a07848" }}>Kel. Massepe, Kab. Sidrap</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
