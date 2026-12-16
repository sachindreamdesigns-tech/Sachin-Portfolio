import { createFileRoute } from "@tanstack/react-router";
import { ProjectDetail } from "@/features/projects/project-detail";

export const Route = createFileRoute("/projects/$slug")({ component: ProjectPage });

function ProjectPage() {
  const { slug } = Route.useParams();
  return <ProjectDetail slug={slug} />;
}
