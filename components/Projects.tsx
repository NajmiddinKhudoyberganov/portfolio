import TechList from "./TechList";
import { profile } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="container section">
      <h2>Projects</h2>
      <div>
        {profile.projects.map((project) => (
          <article key={project.slug} className="endpoint project">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <TechList items={project.stack} />
            <div className="project-links">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.link.includes("expo.dev") ? "App build" : "Live site"} ↗
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer">
                  Code ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
