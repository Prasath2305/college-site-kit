"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { scenes } from "@/data/site";

const SECONDS = 7;

/** Full-screen photo scenes with a named index. The headline, line and buttons are passed in as children. */
export function Hero({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || scenes.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setNow((n) => (n + 1) % scenes.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [now, playing]);

  return (
    <section className="hero" style={{ "--seconds": `${SECONDS}s`, "--count": scenes.length } as CSSProperties}>
      {scenes.map((scene, i) => (
        <div key={scene.photo} className={`scene ${i === now ? "on" : ""}`} aria-hidden={i !== now}>
          <Image
            src={scene.photo}
            alt={scene.alt}
            fill
            sizes="100vw"
            quality={88}
            preload={i === 0}
            style={{ "--focus": scene.focus, "--tall": scene.tall } as CSSProperties}
          />
        </div>
      ))}

      <div className="wrap hero-text">{children}</div>

      {scenes.length > 1 && (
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
      )}
    </section>
  );
}
