import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  link: string;
  linkText: string;
  tags?: string[];
}

const projectsDirectory = path.join(process.cwd(), 'src/content/projects');

export function getProjects(): Project[] {
  const fileNames = fs.readdirSync(projectsDirectory);
  const projects = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title,
        description: data.description,
        image: data.image,
        link: data.link,
        linkText: data.linkText || 'View Project',
        tags: data.tags || [],
      };
    });

  // Sort by order field or filename
  return projects.sort((a, b) => {
    const orderA = parseInt(a.slug.split('-')[0]) || 0;
    const orderB = parseInt(b.slug.split('-')[0]) || 0;
    return orderA - orderB;
  });
}
