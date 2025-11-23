import Image from 'next/image';
import { Project } from '@/lib/projects';
import { getImagePath } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  isAlternate?: boolean;
}

export default function ProjectCard({ project, isAlternate = false }: ProjectCardProps) {
  const bgColor = isAlternate ? 'bg-gray-100' : 'bg-white';

  return (
    <section className={`py-8 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-16 lg:px-40">
        <div className={`grid md:grid-cols-2 gap-8 items-center ${isAlternate ? 'md:flex-row-reverse' : ''}`}>
          {/* Image */}
          <div className={`${isAlternate ? 'md:order-2' : ''}`}>
            <Image
              src={getImagePath(project.image)}
              alt={project.title}
              width={600}
              height={400}
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>

          {/* Content */}
          <div className={`${isAlternate ? 'md:order-1' : ''}`}>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {project.title}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {project.description}
            </p>
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-blue-500 text-white font-bold uppercase tracking-wider rounded shadow-lg hover:bg-blue-600 hover:-translate-y-1 transition-all"
            >
              {project.linkText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
