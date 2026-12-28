"use client";

import { Children, useEffect, useRef, useState } from "react";

const tabs = [
  ["about", "Who am I?"],
  ["skills", "Technical skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Tabs({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState("about");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1);
      if (!tabs.some(([tab]) => tab === id)) return;
      setActive(id);
      requestAnimationFrame(() => box.current?.scrollIntoView());
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div ref={box} className="below">
      <nav className="container tabbar" aria-label="Sections">
        {tabs.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      {Children.toArray(children).map((panel, i) => (
        <div key={tabs[i][0]} hidden={active !== tabs[i][0]}>
          {panel}
        </div>
      ))}
    </div>
  );
}
