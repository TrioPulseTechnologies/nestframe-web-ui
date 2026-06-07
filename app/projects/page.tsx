import Navbar from "@/components/Navbar";
import ProjectsHero from "@/components/ProjectsHero";
import ProjectsGallery from "@/components/ProjectsGallery";
import Footer from "@/components/Footer";
import AboutCTA from "@/components/AboutCTA";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <ProjectsHero />
      <ProjectsGallery />
      <AboutCTA />
      <Footer />
    </>
  );
}