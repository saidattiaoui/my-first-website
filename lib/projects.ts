import fs from "node:fs";
import path from "node:path";
import { PROJECTS, type ProjectItem } from "@/data/projects";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const PROJECTS_PUBLIC_DIR = path.join(process.cwd(), "public", "projects");

export interface ProjectGalleryImage {
  src: string;
  filename: string;
  index: number;
}

export interface ProjectNeighbors {
  project: ProjectItem;
  index: number;
  prev: { project: ProjectItem; index: number } | null;
  next: { project: ProjectItem; index: number } | null;
}

export function getAllProjects(): ProjectItem[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): ProjectNeighbors | null {
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) return null;

  const prevIndex =
    PROJECTS.length > 1 ? (index - 1 + PROJECTS.length) % PROJECTS.length : -1;
  const nextIndex = PROJECTS.length > 1 ? (index + 1) % PROJECTS.length : -1;

  return {
    project: PROJECTS[index],
    index,
    prev:
      prevIndex >= 0
        ? { project: PROJECTS[prevIndex], index: prevIndex }
        : null,
    next:
      nextIndex >= 0
        ? { project: PROJECTS[nextIndex], index: nextIndex }
        : null,
  };
}

function resolveProjectFolder(project: ProjectItem): string | null {
  // Read actual directory names from disk so casing is exact even on
  // case-insensitive filesystems like Windows (e.g. "opticmar" -> "Opticmar").
  try {
    const dirs = fs
      .readdirSync(PROJECTS_PUBLIC_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    const exactSlug = dirs.find((name) => name === project.id);
    if (exactSlug) return exactSlug;

    const lowerSlug = project.id.toLowerCase();
    const ciSlug = dirs.find((name) => name.toLowerCase() === lowerSlug);
    if (ciSlug) return ciSlug;

    const exactTitle = dirs.find((name) => name === project.title);
    if (exactTitle) return exactTitle;

    const lowerTitle = project.title.toLowerCase();
    const ciTitle = dirs.find((name) => name.toLowerCase() === lowerTitle);
    if (ciTitle) return ciTitle;
  } catch {
    return null;
  }

  return null;
}

/**
 * Automatically reads all supported images (.jpg, .jpeg, .png, .webp, .avif)
 * from public/projects/[slug]/ (or matching title folder), sorted alphabetically
 * with natural numeric order (e.g. 1.png, 2.png, ..., 10.png).
 * Safely falls back to the project's cover image if the folder is missing or empty.
 */
export function getProjectGallery(project: ProjectItem): ProjectGalleryImage[] {
  const folderName = resolveProjectFolder(project);

  if (folderName) {
    const fullDir = path.join(PROJECTS_PUBLIC_DIR, folderName);
    try {
      const files = fs
        .readdirSync(fullDir, { withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => entry.name)
        .filter((name) =>
          ALLOWED_EXTENSIONS.has(path.extname(name).toLowerCase())
        )
        .sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
        );

      if (files.length > 0) {
        const encodedFolder = encodeURIComponent(folderName);
        return files.map((filename, index) => ({
          src: `/projects/${encodedFolder}/${encodeURIComponent(filename)}`,
          filename,
          index,
        }));
      }
    } catch {
      // Fall through to cover image fallback
    }
  }

  return [
    {
      src: project.image,
      filename: path.basename(project.image),
      index: 0,
    },
  ];
}
