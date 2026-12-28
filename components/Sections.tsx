import {
  siCss,
  siDjango,
  siExpo,
  siExpress,
  siGit,
  siGithub,
  siHandlebarsdotjs,
  siHtml5,
  siJavascript,
  siMongodb,
  siMongoose,
  siMysql,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  type SimpleIcon,
} from "simple-icons";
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

const icons: Record<string, SimpleIcon> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  HBS: siHandlebarsdotjs,
  "React Native": siReact,
  Expo: siExpo,
  Python: siPython,
  Django: siDjango,
  "Node.js": siNodedotjs,
  Express: siExpress,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Mongoose: siMongoose,
  Git: siGit,
  GitHub: siGithub,
};

const strengths = [
  { title: "Problem Solving", path: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z" },
  { title: "Performance Optimization", path: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z" },
  { title: "Responsive Design", path: "M3 5h18v11H3zM8 20h8M12 16v4" },
];

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="skills-card">
        <p>
          The tools and technologies behind my work: what I use to build, solve
          problems, and turn ideas into working software.
        </p>

        <ul className="strengths">
          {strengths.map(({ title, path }) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={path} />
              </svg>
              {title}
            </li>
          ))}
        </ul>

        {Object.entries(profile.skills).map(([group, items]) => (
          <div key={group} className="skill-group">
            <h3>{group}</h3>
            <ul className="tags">
              {items.map((item) => (
                <li key={item}>
                  {icons[item] && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={icons[item].path} />
                    </svg>
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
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
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </Section>
  );
}