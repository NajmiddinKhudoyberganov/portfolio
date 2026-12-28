import { profile } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        {profile.projects.map((project) => (
          <article key={project.slug} className="project">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="tags">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                View project
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
