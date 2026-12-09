import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Inter with its optical-size axis: opsz 14 = text, opsz 32 = "Inter Display"
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", axes: ["opsz"], style: ["normal", "italic"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Riddhi Clinic — Dermatology & Skincare",
  description:
    "Expert dermatological treatments and personalized skincare solutions designed to restore your skin's health, confidence, and natural glow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
