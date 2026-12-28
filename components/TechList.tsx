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

export default function TechList({ items }: { items: string[] }) {
  return (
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
  );
}
