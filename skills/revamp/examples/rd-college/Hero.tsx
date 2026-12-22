"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

const scenes = [
  { name: "Film studio", photo: "viscom-shoot", focus: "50% 38%", tall: "9% 50%", alt: "Visual communication students lighting a scene on the studio floor" },
  { name: "Library", photo: "library", focus: "50% 30%", tall: "50% 50%", alt: "Two students reading together between the library shelves" },
  { name: "RaDar night", photo: "radar-wings", focus: "50% 70%", tall: "21% 50%", alt: "Dancers with glowing wings on a blue stage" },
  { name: "Hackathon", photo: "trophy", focus: "50% 45%", tall: "34% 50%", alt: "Students in lilac and black blazers lifting the hackathon trophy" },
];

const SECONDS = 7;

export function Hero() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setNow((n) => (n + 1) % scenes.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [now, playing]);

  return (
    <section className="hero" style={{ "--seconds": `${SECONDS}s` } as CSSProperties}>
      {scenes.map((scene, i) => (
        <div key={scene.photo} className={`scene ${i === now ? "on" : ""}`} aria-hidden={i !== now}>
          <Image
            src={`/photos/${scene.photo}.jpg`}
            alt={scene.alt}
            fill
            sizes="100vw"
            quality={88}
            preload={i === 0}
            style={{ "--focus": scene.focus, "--tall": scene.tall } as CSSProperties}
          />
        </div>
      ))}

      <div className="wrap hero-text">
        <h1>Learn it by making it</h1>
        <p>
          RD National is an arts and science college in Erode with a film studio, an iMac lab and a sewing floor. You’ll
          use them.
        </p>
        <div className="actions">
          <Link className="button gold" href="/courses">
            Browse 21 courses
          </Link>
          <Link className="button glass" href="/visit">
            Ask about admission
          </Link>
        </div>
      </div>

      <div className="wrap hero-index">
        {scenes.map((scene, i) => (
          <button
            key={scene.photo}
            type="button"
            className={i === now ? (playing ? "on run" : "on") : ""}
            aria-pressed={i === now}
            onClick={() => {
              setNow(i);
              setPlaying(false);
            }}
          >
            {scene.name}
          </button>
        ))}
        <button type="button" className="pause" onClick={() => setPlaying((p) => !p)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </section>
  );
}
