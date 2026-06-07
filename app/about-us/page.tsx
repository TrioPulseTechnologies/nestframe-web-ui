import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutPhilosophy from "@/components/AboutPhilosophy";
import AboutProcess from "@/components/AboutProcess";
import AboutStory from "@/components/AboutStory";
import AboutCTA from "@/components/AboutCTA";

export const metadata = {
  title: "About Us | Nestframe Studio",
  description:
    "Nestframe Studio is a modern interior design studio focused on thoughtful, layered spaces for homes and boutique hospitality.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f4ede4] text-[#231d18]">
        <AboutHero />
        <AboutPhilosophy />
        <AboutProcess />
        <AboutStory />
        <AboutCTA />
      </main>
      <Footer />
    </>
  );
}
