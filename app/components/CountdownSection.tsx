"use client";

import { useEffect, useState } from "react";
import Divider from "./Divider";

interface TimeLeft {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

const WEDDING_DATE = new Date("2026-02-14T08:00:00+08:00");

function calcTimeLeft(): TimeLeft {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) {
    return { days: "00", hours: "00", mins: "00", secs: "00" };
  }
  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000) / 60000);
  const secs  = Math.floor((diff % 60000) / 1000);
  return {
    days:  String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    mins:  String(mins).padStart(2, "0"),
    secs:  String(secs).padStart(2, "0"),
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState<TimeLeft>({ days: "00", hours: "00", mins: "00", secs: "00" });

  useEffect(() => {
    setTime(calcTimeLeft());
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { num: time.days,  label: "Hari"  },
    { num: time.hours, label: "Jam"   },
    { num: time.mins,  label: "Menit" },
    { num: time.secs,  label: "Detik" },
  ];

  return (
    <section id="countdown">
      <div className="fade-up">
        <p className="section-eyebrow">Menghitung Hari</p>
        <Divider />

        <div className="countdown-grid">
          {blocks.map(({ num, label }) => (
            <div key={label} className="cd-block">
              <span className="cd-num">{num}</span>
              <span className="cd-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
