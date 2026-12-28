import type { IconType } from "react-icons";
import { FaHtml5, FaCss3Alt } from "react-icons/fa6";
import {
  SiJavascript, SiHandlebarsdotjs, SiReact, SiExpo, SiPython,
  SiDjango, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb,
  SiMysql, SiMongoose, SiGit, SiGithub, SiLinux, SiPostman,
  SiPythonanywhere, SiVercel,
} from "react-icons/si";

const icons: Record<string, IconType> = {
  html: FaHtml5, css: FaCss3Alt, javascript: SiJavascript,
  hbs: SiHandlebarsdotjs, "react native": SiReact, expo: SiExpo,
  python: SiPython, django: SiDjango, "node.js": SiNodedotjs,
  express: SiExpress, postgresql: SiPostgresql, mongodb: SiMongodb,
  mysql: SiMysql, mongoose: SiMongoose, git: SiGit, github: SiGithub,
  linux: SiLinux, postman: SiPostman,
  pythonanywhere: SiPythonanywhere, vercel: SiVercel,
};

export default function SkillList({ items }: { items: string[] }) {
  return (
    <ul style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", listStyle: "none", margin: 0, padding: 0 }}>
      {items.map((name) => {
        const Icon = icons[name.toLowerCase()];
        return (
          <li key={name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {Icon && <Icon aria-hidden />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
