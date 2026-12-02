import type { PortfolioProject } from "./types.js";

/**
 * Create one accessible project card element using textContent only.
 * Using textContent prevents raw HTML injection from project data.
 */
export function createProjectCard(project: PortfolioProject): HTMLElement {
  const article = document.createElement("article");
  article.className = "project-card";
  article.setAttribute("data-project-id", project.id);

  const title = document.createElement("h3");
  title.className = "project-card-title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.className = "project-card-summary";
  summary.textContent = project.summary;

  const tagList = document.createElement("ul");
  tagList.className = "project-card-tags";
  for (const tagText of project.tags) {
    const tagItem = document.createElement("li");
    tagItem.className = "project-card-tag";
    tagItem.textContent = tagText;
    tagList.appendChild(tagItem);
  }

  const link = document.createElement("a");
  link.className = "project-card-link";
  link.href = project.repoUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View repository";

  article.append(title, summary, tagList, link);
  return article;
}

/**
 * Render all portfolio projects into the target container element.
 * Returns the number of rendered cards.
 */
export function renderProjects(
  container: HTMLElement,
  projects: readonly PortfolioProject[],
): number {
  container.replaceChildren();

  if (projects.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "projects-empty";
    emptyState.textContent = "No projects are available right now.";
    container.appendChild(emptyState);
    return 0;
  }

  const fragment = document.createDocumentFragment();
  for (const project of projects) {
    fragment.appendChild(createProjectCard(project));
  }
  container.appendChild(fragment);
  return projects.length;
}
