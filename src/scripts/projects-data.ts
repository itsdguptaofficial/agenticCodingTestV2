import type { PortfolioProject } from "./types.js";

/**
 * Sample project entries for the initial portfolio prototype.
 */
export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "vercel-monochrome-ui",
    title: "Monochrome Design System",
    summary: "A dark monochrome token and layout system built with plain CSS.",
    tags: ["HTML", "CSS", "Accessibility"],
    repoUrl: "https://github.com/itsdguptaofficial/agenticCodingTestV2",
  },
  {
    id: "ste-docs-validator",
    title: "STE-Style Docs Validator",
    summary: "A Python script that checks rule frontmatter and plain English limits.",
    tags: ["Python", "CI", "Documentation"],
    repoUrl: "https://github.com/itsdguptaofficial/agenticCodingTestV2",
  },
  {
    id: "typed-dom-renderer",
    title: "Typed DOM Renderer",
    summary: "A zero-dependency TypeScript module that renders cards safely.",
    tags: ["TypeScript", "Vitest", "DOM"],
    repoUrl: "https://github.com/itsdguptaofficial/agenticCodingTestV2",
  },
];
