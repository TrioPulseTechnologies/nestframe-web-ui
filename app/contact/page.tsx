import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "Contact | Nestframe Studio",
  description:
    "Contact Nestframe Studio to begin a premium interior design project with thoughtful, elegant spaces.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f4ede4] text-[#231d18]">
        <ContactHero />
        <ContactForm />
        <ContactMap />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}
