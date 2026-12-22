import s from "./Board.module.css";

const pips: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

/** How far the cube has to turn to bring each face to the front. */
export const faceTurn: Record<number, { x: number; y: number }> = {
  1: { x: 0, y: 0 },
  2: { x: -90, y: 0 },
  3: { x: 0, y: -90 },
  4: { x: 0, y: 90 },
  5: { x: 90, y: 0 },
  6: { x: 0, y: 180 },
};

export function Die({ x, y }: { x: number; y: number }) {
  return (
    <span className={s.die} aria-hidden="true">
      <span className={s.cube} style={{ transform: `rotateX(${x}deg) rotateY(${y}deg)` }}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span key={n} className={`${s.face} ${s[`face${n}`]}`}>
            {pips[n].map((cell) => (
              <i key={cell} style={{ gridArea: `${Math.ceil(cell / 3)} / ${((cell - 1) % 3) + 1}` }} />
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
