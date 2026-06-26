import type { Metadata } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Undangan Pernikahan – Bugis Sulawesi Selatan",
  description:
    "Undangan pernikahan Ahmad Firdaus & Nur Aisyah – Walimatul 'Ursy, Sabtu 14 Februari 2026 di Gedung Graha Sawerigading, Makassar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* Great Vibes tidak tersedia di next/font/google, load via link */}
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${playfair.variable} ${nunito.variable} lipa-bg`}>
        {children}
      </body>
    </html>
  );
}
