import Image from "next/image";
import Link from "next/link";
import { CourseFinder } from "@/components/CourseFinder";
import { FeeCalculator } from "@/components/FeeCalculator";
import { Hero } from "@/components/Hero";
import { college, fees, rooms } from "@/data/site";

/*
  TODO this is one possible order, taken from RD College. Reorder, cut and add sections to suit this college,
  as planned in docs/design.md, then delete this comment.
*/
export default function Home() {
  return (
    <>
      <Hero>
        <h1>TODO three to six words</h1>
        <p>TODO one sentence with the college, the town and two or three real things it has.</p>
        <div className="actions">
          <Link className="button accent" href="/courses">
            TODO
          </Link>
          <Link className="button glass" href="/visit">
            Ask about admission
          </Link>
        </div>
      </Hero>

      <section className="wrap block intro">
        <div>
          <h2 className="display">TODO</h2>
          <p className="lead">TODO</p>
          <dl className="facts">
            <div>
              <dt>TODO a number that is true</dt>
              <dd>0</dd>
            </div>
          </dl>
          <Link className="more" href="/about">
            TODO
          </Link>
        </div>
        <div className="pair">
          <Image src="/photos/TODO.jpg" alt="TODO" width={1600} height={1066} sizes="(max-width: 900px) 130vw, 75vw" />
          <Image src="/photos/TODO.jpg" alt="TODO" width={720} height={481} sizes="(max-width: 900px) 60vw, 30vw" />
        </div>
      </section>

      <section className="mist">
        <div className="wrap block">
          <h2 className="display">Find your course</h2>
          <CourseFinder />
        </div>
      </section>

      <section className="wrap block">
        <div className="split-head">
          <h2 className="display">TODO</h2>
          <Link className="more" href="/campus">
            See the whole campus
          </Link>
        </div>
        <div className="rooms-grid">
          {rooms.slice(0, 3).map((r) => (
            <Link key={r.id} href={`/campus#${r.id}`}>
              <Image src={r.photo} alt={r.alt} fill sizes="(max-width: 900px) 100vw, 65vw" />
              <span>
                <b>{r.name}</b>
                TODO five to eight words for each room
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TODO the signature feature: one interactive idea that could only belong to this college. See references/design.md. */}

      {fees && (
        <section className="mist" id="fees">
          <div className="wrap block">
            <h2 className="display">TODO</h2>
            <FeeCalculator fees={fees} />
          </div>
        </section>
      )}

      <section className="cinema">
        <Image src="/photos/TODO.jpg" alt="TODO" fill sizes="100vw" />
        <div className="wrap">
          <h2 className="display">Come and see it for yourself</h2>
          <p>TODO where the campus is</p>
          <div className="actions">
            <Link className="button accent" href="/visit">
              Apply or plan a visit
            </Link>
            <a className="button glass" href={college.phoneHref}>
              Call {college.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
