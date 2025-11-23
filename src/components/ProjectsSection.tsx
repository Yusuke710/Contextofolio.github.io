import { getProjects } from '@/lib/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const projects = getProjects();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 mb-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Projects
        </h2>
        <p className="text-gray-600 text-center">
          Explore my work and contributions
        </p>
      </div>

      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          isAlternate={index % 2 === 1}
        />
      ))}
    </div>
  );
}
