"use client";

import Link from "next/link";
import { useState } from "react";
import { courses, fields, levelNames, type Level } from "@/data/site";

// Only the levels this college really offers.
const options: ("All" | Level)[] = [
  "All",
  ...(Object.keys(levelNames) as Level[]).filter((l) => courses.some((c) => c.level === l)),
];

export function CourseList() {
  const [level, setLevel] = useState<"All" | Level>("All");
  const shown = courses.filter((c) => level === "All" || c.level === level);

  return (
    <div>
      <div className="chips" role="group" aria-label="Filter by level">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === level} onClick={() => setLevel(o)}>
            {o === "All" ? "All courses" : levelNames[o]}
          </button>
        ))}
        <p aria-live="polite">{shown.length} {shown.length === 1 ? "course" : "courses"}</p>
      </div>
      {fields.map((f) => {
        const list = shown.filter((c) => c.field === f.name);
        if (!list.length) return null;
        return (
          <section key={f.name} className="course-group">
            <h2>{f.name}</h2>
            <ul>
              {list.map((c) => (
                <li key={c.level + c.degree + c.subject}>
                  <b>{c.degree}</b>
                  <span>{c.subject}</span>
                  <Link
                    href={`/visit?course=${encodeURIComponent(`${c.degree} ${c.subject}`)}#enquire`}
                    aria-label={`Ask about ${c.degree} ${c.subject}`}
                  >
                    Ask about this
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
