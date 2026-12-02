import { describe, expect, it } from "vitest";
import { createProjectCard, renderProjects } from "../src/scripts/render-projects.js";
import type { PortfolioProject } from "../src/scripts/types.js";

const SAMPLE_PROJECT: PortfolioProject = {
  id: "sample-1",
  title: "Sample Project",
  summary: "A short project summary.",
  tags: ["TypeScript", "CSS"],
  repoUrl: "https://example.com/repo",
};

describe("createProjectCard", () => {
  it("renders title, summary, tags, and safe link attributes", () => {
    const card = createProjectCard(SAMPLE_PROJECT);
    expect(card.getAttribute("data-project-id")).toBe("sample-1");
    expect(card.querySelector("h3")?.textContent).toBe("Sample Project");
    expect(card.querySelector("p")?.textContent).toBe("A short project summary.");
    expect(card.querySelectorAll("li")).toHaveLength(2);

    const link = card.querySelector("a");
    expect(link?.getAttribute("href")).toBe("https://example.com/repo");
    expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("escapes HTML-like strings by using textContent", () => {
    const unsafeProject: PortfolioProject = {
      ...SAMPLE_PROJECT,
      title: "<script>alert(1)</script>",
    };
    const card = createProjectCard(unsafeProject);
    expect(card.querySelector("script")).toBeNull();
    expect(card.querySelector("h3")?.textContent).toBe("<script>alert(1)</script>");
  });
});

describe("renderProjects", () => {
  it("renders an empty state when the project list is empty", () => {
    const container = document.createElement("div");
    const count = renderProjects(container, []);
    expect(count).toBe(0);
    expect(container.querySelector(".projects-empty")?.textContent).toBe(
      "No projects are available right now.",
    );
  });

  it("renders all projects and replaces previous children", () => {
    const container = document.createElement("div");
    container.textContent = "Old content";
    const count = renderProjects(container, [SAMPLE_PROJECT]);
    expect(count).toBe(1);
    expect(container.querySelectorAll(".project-card")).toHaveLength(1);
  });
});
