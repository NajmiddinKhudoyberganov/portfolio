"use client";

import { useEffect, useState } from "react";

const tabs = [
  ["about", "Who am I?"],
  ["skills", "Technical skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Menu() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const update = () => {
      const id = window.location.hash.slice(1);
      if (tabs.some(([tab]) => tab === id)) setActive(id);
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <div className="menu">
      {tabs.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
          {label}
        </a>
      ))}
    </div>
  );
}
