"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { places } from "@/data/site";
import { Die, faceTurn } from "./Die";
import s from "./Board.module.css";

const total = places.length;

/** Walk clockwise round the edge of a cols x rows grid, from the top left. */
function cell(i: number, cols: number, rows: number) {
  if (i < cols) return { x: i, y: 0 };
  i -= cols;
  if (i < rows - 2) return { x: cols - 1, y: i + 1 };
  i -= rows - 2;
  if (i < cols) return { x: cols - 1 - i, y: rows - 1 };
  i -= cols;
  return { x: 0, y: rows - 2 - i };
}

/** The board is 6 x 4 on wide screens and 4 x 6 on narrow ones. Both have 16 edge squares. */
function spot(i: number) {
  const wide = cell(i, 6, 4);
  const tall = cell(i, 4, 6);
  return { "--wx": wide.x, "--wy": wide.y, "--tx": tall.x, "--ty": tall.y, "--i": i } as CSSProperties;
}

export function Board() {
  const [at, setAt] = useState(0);
  const [landed, setLanded] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [rolled, setRolled] = useState<number | null>(null);
  const [lapped, setLapped] = useState(false);
  const [moving, setMoving] = useState(false);
  const [turn, setTurn] = useState({ x: 0, y: 0 });
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const land = useCallback((i: number) => {
    setAt(i);
    setLanded(i);
    setSeen((prev) => (prev.includes(i) ? prev : [...prev, i]));
    setMoving(false);
  }, []);

  function roll() {
    if (moving) return;
    const n = 1 + Math.floor(Math.random() * 6);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRolled(n);
    setTurn((t) => ({
      x: (Math.round(t.x / 360) + (calm ? 0 : 2)) * 360 + faceTurn[n].x,
      y: (Math.round(t.y / 360) + (calm ? 0 : 1)) * 360 + faceTurn[n].y,
    }));
    if (at + n >= total) setLapped(true);
    if (calm) {
      land((at + n) % total);
      return;
    }
    setMoving(true);
    for (let step = 1; step <= n; step++) {
      const next = (at + step) % total;
      timers.current.push(
        window.setTimeout(() => (step === n ? land(next) : setAt(next)), 750 + step * 270),
      );
    }
  }

  const place = places[landed];

  return (
    <section className={s.hero} aria-label="Campus board">
      <div className={s.intro}>
        <h2>Take a turn around campus</h2>
        <p>Sixteen places and one die. Roll it and see where you land, or pick any square that looks interesting.</p>
      </div>

      <div className={s.board}>
        {places.map((p, i) => (
          <button
            key={p.name}
            type="button"
            className={`${s.tile} ${p.photo ? "" : s.flat} ${i === at ? s.here : ""}`}
            style={spot(i)}
            onClick={() => !moving && land(i)}
            aria-label={`Go to ${p.name}`}
            aria-pressed={i === landed}
          >
            <span className={s.name}>{p.name}</span>
            {p.photo ? (
              <span className={s.photo}>
                <Image
                  src={p.photo}
                  alt=""
                  fill
                  sizes="(max-width: 860px) 50vw, 34vw"
                  style={{ objectPosition: p.focus }}
                />
              </span>
            ) : (
              <span className={s.figure}>
                <b>{p.big}</b>
                {p.small}
              </span>
            )}
          </button>
        ))}

        <span className={s.token} style={spot(at)} aria-hidden="true">
          <svg key={at} viewBox="0 0 48 68" className={s.pawn}>
            <path
              className={s.pawnEdge}
              d="M8 66c-3 0-5-2-5-5 0-9 11-12 13-25h-4c-2 0-3-4 0-5 2-1 4-2 5-4a13 13 0 1 1 14 0c1 2 3 3 5 4 3 1 2 5 0 5h-4c2 13 13 16 13 25 0 3-2 5-5 5Z"
            />
            <path
              className={s.pawnStar}
              d="m24 7 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1-5.4-3-5.4 3 1.1-6.1-4.5-4.2 6.1-.8Z"
            />
          </svg>
        </span>

        <div className={s.centre}>
          <div className={s.card} key={landed}>
            <div className={s.cardPhoto}>
              {place.photo ? (
                <Image
                  src={place.photo}
                  alt={place.alt ?? ""}
                  fill
                  sizes="(max-width: 860px) 45vw, 480px"
                  style={{ objectPosition: place.focus }}
                />
              ) : (
                <span className={s.figure}>
                  <b>{place.big}</b>
                  {place.small}
                </span>
              )}
            </div>
            <div className={s.cardText} aria-live="polite">
              <h3>{place.name}</h3>
              <p>{place.text}</p>
              <Link href={place.href}>{place.link}</Link>
            </div>
          </div>

          <div className={s.rollRow}>
            <button type="button" className={s.roll} onClick={roll} aria-disabled={moving}>
              <Die x={turn.x} y={turn.y} />
              <span>{moving ? `You rolled ${rolled}` : rolled ? "Roll again" : "Roll the die"}</span>
            </button>
            <p className={s.score}>
              {lapped ? (
                <>
                  That’s a full lap. <Link href="/visit">Now come and walk it.</Link>
                </>
              ) : (
                `${seen.length} of ${total} places seen`
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
