import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectGallery,
} from "@/lib/projects";
import { buildProjectMetadata } from "@/lib/seo";
import { ProjectDetailPage } from "@/components/projects/ProjectDetailPage";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getProjectBySlug(slug);
  if (!data) return {};
  return buildProjectMetadata("ar", data.project);
}

export default async function ArabicProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getProjectBySlug(slug);
  if (!data) notFound();

  const images = getProjectGallery(data.project);
  return <ProjectDetailPage lang="ar" data={data} images={images} />;
}
