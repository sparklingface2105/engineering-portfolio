import Link from "next/link";
import type { Project } from "@/src/types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <li>
      <Link className="project-link" href={`/projects/${project.id}`}>
        {project.title}
      </Link>
    </li>
  );
}
