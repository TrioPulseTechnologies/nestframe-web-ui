import BeforeAfterSection from "@/components/BeforeAfterSection";
import Footer from "@/components/Footer";
import MaterialPalette from "@/components/MaterialPalette";
import NextProject from "@/components/NextProject";
import ProjectFacts from "@/components/ProjectFacts";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectHero from "@/components/ProjectHero";
import ProjectStory from "@/components/ProjectStory";
import { getNextProject, getProjectBySlug, projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project | Nestframe Studio",
      description: "Explore premium interior design projects from Nestframe Studio.",
    };
  }

  return {
    title: `${project.title} | Nestframe Studio`,
    description: project.short,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    // Debug fallback: show attempted slug and available projects (helps diagnose 404s)
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#faf8f5]">
        <div className="max-w-2xl p-8">
          <h1 className="text-2xl font-semibold mb-4">Project not found</h1>
          <p className="mb-4">Attempted slug: <strong>{slug}</strong></p>
          <p className="mb-4">Available projects:</p>
          <ul className="list-disc ml-6 mb-6">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="text-[#6b5f55] underline">
                  {p.title} — {p.slug}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/projects" className="text-[#6b5f55] underline">Back to projects</Link>
        </div>
      </main>
    );
  }

  const nextProject = getNextProject(project.slug);

  return (
    <main className="bg-[#faf8f5] text-[#231d18]">
      <Navbar />  
      <ProjectHero project={project} />
      <ProjectFacts
        area={project.area}
        budget={project.budget}
        duration={project.duration}
        location={project.location}
        completed={project.completed}
      />
      <ProjectStory title={project.storyTitle} content={project.content} />
      <ProjectGallery images={project.images} />
      <MaterialPalette materials={project.materials} />
      <BeforeAfterSection beforeImage={project.beforeImage} afterImage={project.afterImage} />
      <NextProject project={nextProject} />
      <Footer />
    </main>
  );
}
