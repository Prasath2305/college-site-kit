import type { Metadata } from "next";
import { CourseList } from "@/components/CourseList";
import { FeeCalculator } from "@/components/FeeCalculator";
import { NextPage } from "@/components/NextPage";
import { PageHead } from "@/components/PageHead";
import { fees } from "@/data/site";

export const metadata: Metadata = {
  title: "Courses",
  description: "TODO how many courses, at which levels, in which fields.",
};

export default function Courses() {
  return (
    <>
      <PageHead title="Courses" line="TODO" photo="/photos/TODO.jpg" focus="50% 50%" alt="TODO" />
      <div className="wrap block">
        <CourseList />
      </div>
      {fees && (
        <section className="mist" id="fees">
          <div className="wrap block">
            <h2 className="display">TODO heading that says what the visitor can work out</h2>
            <FeeCalculator fees={fees} />
          </div>
        </section>
      )}
      <NextPage href="/campus" name="Campus" line="TODO" photo="/photos/TODO.jpg" />
    </>
  );
}
