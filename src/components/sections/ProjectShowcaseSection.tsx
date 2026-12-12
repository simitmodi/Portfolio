import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionTitle from '@/components/shared/SectionTitle';
import ProjectCard from '@/components/projects/ProjectCard';
import { featuredProjects } from '@/data/projectsData';

export default function ProjectShowcaseSection() {
  return (
    <section
      id="projects"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-border bg-background py-16 md:min-h-screen md:py-20 scroll-mt-14 md:scroll-mt-0"
    >
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            number="02"
            subtitle="Selected desktop applications, systems utilities, privacy-conscious platforms, and AI prototypes verified directly from implementation."
            className="mb-0"
          >
            Featured Projects
          </SectionTitle>
          <div className="mb-8 md:mb-10">
            <Button asChild variant="outline" className="h-10">
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFlagship={index === 0}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Button asChild variant="outline" className="w-full h-11">
            <Link href="/projects">
              View All Projects & Archive
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
