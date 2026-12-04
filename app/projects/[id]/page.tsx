import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/src/data/projects";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((entry) => entry.id === id);
  if (!project) notFound();

  return (
    <main className="shell inner-page">
      <Link className="text-link" href="/#projects">All projects</Link>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <dl className="project-details">
        <div><dt>Domain</dt><dd>{project.domain}</dd></div>
        <div><dt>Status</dt><dd className="project-status">{project.status.replace("-", " ")}</dd></div>
        <div><dt>Technologies</dt><dd>{project.technologies.join(", ")}</dd></div>
      </dl>
    </main>
  );
}
