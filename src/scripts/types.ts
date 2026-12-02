/**
 * Represents one portfolio project item shown on the website.
 */
export interface PortfolioProject {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  repoUrl: string;
}
