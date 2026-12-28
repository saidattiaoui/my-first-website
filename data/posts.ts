export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image?: string;
}

/**
 * The original WordPress theme bundles no sample blog posts and hides the
 * Blog/Insights section from visitors when no published posts exist.
 * Populate this array (or connect a headless CMS/API) to show the section.
 */
export const POSTS: BlogPost[] = [];
