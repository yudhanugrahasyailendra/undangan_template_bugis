"use client";

import { useState, FormEvent } from "react";
import Divider from "./Divider";

export default function RSVPSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleRSVP(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Tambahkan integrasi backend/WhatsApp API di sini
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setTimeout(() => {
        setSubmitted(false);
        (e.target as HTMLFormElement).reset();
      }, 4000);
    }, 500);
  }

  return (
    <section id="rsvp">
      <div className="fade-up">
        <p className="section-eyebrow">Konfirmasi Kehadiran</p>
        <Divider />

        <p className="rsvp-desc" style={{ marginTop: 20 }}>
          Merupakan suatu kehormatan dan kebahagiaan apabila Bapak/Ibu/Saudara/i
          berkenan hadir dalam acara pernikahan kami.
        </p>

        <form className="rsvp-form" onSubmit={handleRSVP}>
          <div>
            <label className="form-label" htmlFor="rsvp-name">Nama Lengkap</label>
            <input
              id="rsvp-name"
              type="text"
              className="form-input"
              placeholder="Masukkan nama Anda"
              required
            />
          </div>

          <div>
            <label className="form-label" htmlFor="rsvp-wa">Nomor WhatsApp</label>
            <input
              id="rsvp-wa"
              type="tel"
              className="form-input"
              placeholder="+62 812 xxxx xxxx"
            />
          </div>

          <div>
            <label className="form-label" htmlFor="rsvp-guests">Jumlah Tamu</label>
            <select id="rsvp-guests" className="form-select">
              <option value="">Pilih jumlah</option>
              <option>1 orang</option>
              <option>2 orang</option>
              <option>3 orang</option>
              <option>4+ orang</option>
            </select>
          </div>

          <div>
            <label className="form-label">Konfirmasi Kehadiran</label>
            <div className="attendance-options">
              <label className="att-option" htmlFor="hadir-yes">
                <input id="hadir-yes" type="radio" name="hadir" value="hadir" />
                <span className="radio-dot" />
                ✅ Hadir
              </label>
              <label className="att-option" htmlFor="hadir-no">
                <input id="hadir-no" type="radio" name="hadir" value="tidak" />
                <span className="radio-dot" />
                ❌ Tidak Hadir
              </label>
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="rsvp-ucapan">Ucapan &amp; Doa</label>
            <textarea
              id="rsvp-ucapan"
              className="form-textarea"
              placeholder="Tuliskan ucapan selamat untuk kedua mempelai..."
            />
          </div>

          <button
            type="submit"
            className="btn-submit"
            disabled={loading || submitted}
            style={
              submitted
                ? { background: "#2C7A1A", letterSpacing: 2 }
                : undefined
            }
          >
            {submitted
              ? "✓ Terkirim – Jazakallah Khairan"
              : loading
              ? "Mengirim..."
              : "Kirim Konfirmasi"}
          </button>
        </form>
      </div>
    </section>
  );
}
