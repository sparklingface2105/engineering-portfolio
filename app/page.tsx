import Link from "next/link";
import ProjectCard from "@/src/compoenents/home/ProjectCard";
import { projects } from "@/src/data/projects";
import "./portfolio-home.css";

export default function Home() {
  return (
    <main className="shell portfolio-home">
      <div className="home-wallpaper" aria-hidden="true">
        <div className="wallpaper-scene">
          <span className="hourglass-sand" />
        </div>
      </div>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <h1 id="hero-heading">From mathematical ideas to intelligent systems.</h1>
          <div className="hero-actions">
            <a className="primary-link" href="#projects">Explore projects</a>
            <Link className="text-link" href="/blog">Read the blog</Link>
          </div>
        </div>
      </section>

      <section id="projects" className="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <ul className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </section>

      <section className="blog-preview" aria-labelledby="blog-heading">
        <h2 id="blog-heading">From the blog</h2>
        <p>Writing on AI and mathematics</p>
        <Link className="text-link" href="/blog">All posts</Link>
      </section>

      <section id="about" className="about" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <p>I&apos;m Pranjali Mane. I explore artificial intelligence, computational mathematics, software engineering, and quantitative research.</p>
      </section>
    </main>
  );
}
