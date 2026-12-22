import type { Metadata } from "next";
import Image from "next/image";
import { NextPage } from "@/components/NextPage";
import { PageHead } from "@/components/PageHead";
import { gallery } from "@/data/site";

export const metadata: Metadata = {
  title: "Student life",
  description: "TODO name the real festivals, clubs, sports and food.",
};

/*
  TODO build this page from what the college really has, then delete this comment. Styles that are ready in globals.css:
  .stage   four large photos of one big event           .day     six mixed photos of ordinary days
  .steps   how one event works, in three or four steps  .food    a photo beside a real price list (.menu)
  .cinema  a full-width photo with a line and one button
  The finished RD College page in the skill's examples folder uses all five.
*/
export default function Life() {
  return (
    <>
      <PageHead title="Student life" line="TODO" photo="/photos/TODO.jpg" focus="50% 50%" alt="TODO" />
      <section className="wrap block">
        <h2 className="display">TODO</h2>
        <div className="day">
          {gallery.map((g) => (
            <div key={g.photo}>
              <Image src={g.photo} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 66vw" />
            </div>
          ))}
        </div>
      </section>
      <NextPage href="/about" name="People" line="TODO" photo="/photos/TODO.jpg" />
    </>
  );
}
