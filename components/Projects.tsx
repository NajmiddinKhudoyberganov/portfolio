import TechList from "./TechList";
import { profile } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="container section">
      <h2>Projects</h2>
      <div>
        {profile.projects.map((project) => (
          <details key={project.slug} className="endpoint">
            <summary>
              <span className="method">GET</span>
              <span className="path">/projects/{project.slug}</span>
              <strong>{project.name}</strong>
            </summary>
            <div className="endpoint-body">
              <p>{project.description}</p>
              <TechList items={project.stack} />
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer">
                  View project
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}