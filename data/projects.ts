export interface ProjectItem {
  id: string;
  title: string;
  image: string;
  width: number;
  height: number;
  /** Optional external or internal project link (leave undefined until supplied). */
  link?: string;
}

/**
 * Sample projects bundled with the original Adfy Futura theme (inc/demo.php).
 * Note: inc/demo.php does not define URLs (_adfy_link) for these entries.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "opticmar",
    title: "Opticmar",
    image: "/images/project-opticmar.webp",
    width: 1000,
    height: 720,
  },
  {
    id: "sigma-works",
    title: "Sigma Works",
    image: "/images/project-sigma-works.webp",
    width: 1000,
    height: 667,
  },
  {
    id: "benyan-hujr",
    title: "Benyan Hujr",
    image: "/images/project-benyan-hujr.webp",
    width: 1000,
    height: 689,
  },
  {
    id: "mabrouka",
    title: "Clinique Mabrouka",
    image: "/images/project-mabrouka.webp",
    width: 808,
    height: 632,
  },
  {
    id: "vitessouf",
    title: "Vitessouf Express",
    image: "/images/project-vitessouf.webp",
    width: 1000,
    height: 667,
  },
];

export const CLIENT_LOGOS = [
  { src: "/images/client-01.webp", width: 260, height: 130 },
  { src: "/images/client-02.webp", width: 260, height: 130 },
  { src: "/images/client-03.webp", width: 260, height: 130 },
  { src: "/images/client-04.webp", width: 260, height: 130 },
  { src: "/images/client-05.webp", width: 260, height: 130 },
  { src: "/images/client-06.webp", width: 260, height: 130 },
] as const;
