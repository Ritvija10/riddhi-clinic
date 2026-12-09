import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { about } from "@/data/content";

export const metadata: Metadata = {
  title: "About — Riddhi Clinic",
  description: about.title,
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutSection />
      <CTA title={about.cta.title} text={about.cta.text} button={about.cta.button} href="/contact" />
      <Footer />
    </main>
  );
}
