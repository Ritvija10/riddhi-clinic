import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import { faq } from "@/data/content";

export const metadata: Metadata = {
  title: "FAQ — Riddhi Clinic",
  description: faq.title,
};

export default function FaqPage() {
  return (
    <main>
      <Navbar />
      <FaqSection />
      <Footer />
    </main>
  );
}
