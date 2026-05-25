"use client";
import { useEffect, useState } from "react";

const PHRASES = [
  "a developer.",
  "a problem solver.",
  "a Purdue Boilermaker.",
  "building cool things.",
  "open to internships.",
];

export default function TypeWriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(90);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(phrase.slice(0, displayed.length + 1));
        setSpeed(90);
        if (displayed.length + 1 === phrase.length) {
          setSpeed(1800);
          setIsDeleting(true);
        }
      } else {
        setDisplayed(phrase.slice(0, displayed.length - 1));
        setSpeed(50);
        if (displayed.length === 0) {
          setIsDeleting(false);
          setPhraseIdx((i) => (i + 1) % PHRASES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIdx, speed]);

  return (
    <span className="gradient-text">
      {displayed}
      <span
        className="inline-block w-0.5 h-[1em] ml-1 align-middle animate-[blink_1s_step-end_infinite]"
        style={{ background: "#2563eb" }}
      />
    </span>
  );
}
