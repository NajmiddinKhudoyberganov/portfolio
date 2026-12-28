"use client";

import { Children, useEffect, useRef, useState } from "react";

const tabs = [
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "contact",
];

export default function Tabs({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState("about");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1);
      if (!tabs.includes(id)) return;
      setActive(id);
      requestAnimationFrame(() => box.current?.scrollIntoView());
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div ref={box} className="below">
      {Children.toArray(children).map((panel, i) => (
        <div key={tabs[i]} hidden={active !== tabs[i]}>
          {panel}
        </div>
      ))}
    </div>
  );
}
