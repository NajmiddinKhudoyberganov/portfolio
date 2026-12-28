import { profile } from "../data/profile";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="container section">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title="About me">
      <p>{profile.about}</p>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {Object.entries(profile.skills).map(([group, items]) => (
          <div key={group} style={{ display: "contents" }}>
            <dt>{group}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {profile.experience.map((job) => (
        <div key={job.title} className="item">
          <h3>{job.title}</h3>
          {job.period && <span>{job.period}</span>}
          <p>{job.details}</p>
        </div>
      ))}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      {profile.education.map((edu) => (
        <div key={edu.degree} className="item">
          <h3>{edu.degree}</h3>
          <span>{[edu.school, edu.year].filter(Boolean).join(",