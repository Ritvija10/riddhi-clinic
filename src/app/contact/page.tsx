import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { contact, WHATSAPP } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact — Riddhi Clinic",
  description: "Let’s talk about what comes next.",
};

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <ContactSection />
      <CTA title={contact.cta.title} text={contact.cta.text} button={contact.cta.button} href={WHATSAPP} />
      <Footer />
    </main>
  );
}
