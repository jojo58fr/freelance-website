import { createProjectFromMarkdown } from "../utils/projectMarkdown";

const projectDocuments = import.meta.glob("../content/projects/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export const allProjects = Object.entries(projectDocuments)
  .map(([filePath, rawSource]) => createProjectFromMarkdown(filePath, rawSource))
  .sort((projectA, projectB) => {
    const yearA = Number(projectA.year) || 0;
    const yearB = Number(projectB.year) || 0;

    if (yearA !== yearB) {
      return yearB - yearA;
    }

    if (projectA.order !== projectB.order) {
      return projectA.order - projectB.order;
    }

    return projectA.title.localeCompare(projectB.title, "fr");
  });

export const featuredProjects = allProjects.filter((project) => project.featured);
