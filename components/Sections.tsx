import { profile } from "../data/profile";
import SkillList from "./SkillList";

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
            <dd>
              <SkillList items={items} />
            </dd>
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
          <span>{[edu.school, edu.year].filter(Boolean).join(", ")}</span>
          <p>GPA: {edu.gpa}</p>
        </div>
      ))}
    </Section>
  );
}

export function Contact() {
  const { email, github, telegram, linkedin } = profile.contacts;
  const links = [
    { label: "Email", href: email && `mailto:${email}` },
    { label: "GitHub", href: github },
    { label: "Telegram", href: telegram },
    { label: "LinkedIn", href: linkedin },
  ].filter((link) => link.href);

  return (
    <Section id="contact" title="Contact">
      <ul className="contacts">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}