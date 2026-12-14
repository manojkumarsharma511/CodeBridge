import { useParams } from "react-router";
import { getProjectBySlug } from "@/data/projects";
import { buildPageMeta } from "@/lib/seo";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import type { Route } from "./+types/project-detail";

export function meta({ params }: Route.MetaArgs) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return buildPageMeta({
      title: "Project Not Found",
      description: "The requested project showcase could not be found.",
      path: `/projects/${params.slug ?? ""}`,
      noIndex: true,
    });
  }

  return buildPageMeta({
    title: `${project.title} (${project.statusLabel})`,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    keywords: [project.title, project.category, ...project.technologies],
  });
}

export default function ProjectDetailRoute() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return <ProjectDetailPage project={project} />;
}
