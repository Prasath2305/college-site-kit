"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { courses, fields, levelNames, type Level } from "@/data/site";

const levels = Object.keys(levelNames) as Level[];

export function CourseFinder() {
  const [field, setField] = useState(fields[0].name);

  return (
    <div className="finder">
      <div className="finder-fields">
        {fields.map((f, i) => {
          const open = f.name === field;
          const list = courses.filter((c) => c.field === f.name);
          return (
            <div key={f.name} className={open ? "field open" : "field"}>
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`field-${i}`} onClick={() => setField(f.name)}>
                  {f.name}
                  <span>{list.length} {list.length === 1 ? "course" : "courses"}</span>
                </button>
              </h3>
              <div className="field-body" id={`field-${i}`} inert={!open}>
                <div>
                  <dl>
                    {levels.map((level) => {
                      const some = list.filter((c) => c.level === level);
                      if (!some.length) return null;
                      return (
                        <div key={level}>
                          <dt>{levelNames[level]}</dt>
                          {some.map((c) => (
                            <dd key={c.degree + c.subject}>
                              {c.degree} {c.subject}
                            </dd>
                          ))}
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            </div>
          );
        })}
        <Link className="button" href="/courses">
          See all courses
        </Link>
      </div>
      <div className="finder-photo">
        {fields.map((f) => (
          <Image
            key={f.name}
            src={f.photo}
            alt={f.name === field ? f.alt : ""}
            aria-hidden={f.name !== field}
            fill
            sizes="(max-width: 900px) 100vw, 52vw"
            className={f.name === field ? "on" : ""}
          />
        ))}
      </div>
    </div>
  );
}
