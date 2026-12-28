"use client";

import { useEffect, useState } from "react";

export default function TechTyper({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(true);
  const word = words[index];

  useEffect(() => {
    const full = !deleting && length === word.length;
    const timer = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (deleting && length === 0) {
          setDeleting(false);
          setIndex((index + 1) % words.length);
        } else setLength(length + (deleting ? -1 : 1));
      },
      full || length === word.length ? 1400 : deleting ? 50 : 100,
    );
    return () => clearTimeout(timer);
  }, [deleting, length, index, word, words.length]);

  return <code className="typer">{word.slice(0, length)}</code>;
}
