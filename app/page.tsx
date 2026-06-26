"use client";

import { useEffect } from "react";
import CornerOrnament from "./components/CornerOrnament";
import CoverSection from "./components/CoverSection";
import CoupleSection from "./components/CoupleSection";
import DateTimeSection from "./components/DateTimeSection";
import CountdownSection from "./components/CountdownSection";
import DoaSection from "./components/DoaSection";
import LokasiSection from "./components/LokasiSection";
import RSVPSection from "./components/RSVPSection";
import Footer from "./components/Footer";

export default function Home() {
  // Scroll fade-up observer – dijalankan di sisi klien
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="invitation">
      {/* Ornamental border frame */}
      <div className="border-frame">
        <div className="corner tl">
          <CornerOrnament />
        </div>
        <div className="corner tr">
          <CornerOrnament />
        </div>
        <div className="corner bl">
          <CornerOrnament />
        </div>
        <div className="corner br">
          <CornerOrnament />
        </div>
      </div>

      {/* ══ 1. COVER ══ */}
      <CoverSection />

      {/* ══ 2. NAMA MEMPELAI ══ */}
      <CoupleSection />

      {/* ══ 3. WAKTU & TEMPAT ══ */}
      <DateTimeSection />

      {/* ══ 4. COUNTDOWN ══ */}
      <CountdownSection />

      {/* ══ 5. DOA ══ */}
      <DoaSection />

      {/* ══ 6. LOKASI ══ */}
      <LokasiSection />

      {/* ══ 7. RSVP ══ */}
      <RSVPSection />

      {/* ══ FOOTER ══ */}
      <Footer />
    </div>
  );
}
