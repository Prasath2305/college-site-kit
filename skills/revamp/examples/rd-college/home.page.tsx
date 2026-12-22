import Image from "next/image";
import Link from "next/link";
import { Board } from "@/components/Board";
import { CourseFinder } from "@/components/CourseFinder";
import { FeeCalculator } from "@/components/FeeCalculator";
import { Hero } from "@/components/Hero";
import { college } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="wrap block intro">
        <div>
          <h2 className="display">A college you can walk into and start building</h2>
          <p className="lead">
            Computing students write apps on rows of iMacs. Visual communication students light and shoot in a
            green-screen studio. Fashion students sew on industrial machines. The classroom is where it starts, and the
            labs are where it sticks.
          </p>
          <dl className="facts">
            <div>
              <dt>Undergraduate courses</dt>
              <dd>13</dd>
            </div>
            <div>
              <dt>Postgraduate courses</dt>
              <dd>5</dd>
            </div>
            <div>
              <dt>Doctoral courses</dt>
              <dd>3</dd>
            </div>
          </dl>
          <Link className="more" href="/about">
            Meet the people who run it
          </Link>
        </div>
        <div className="pair">
          <Image
            src="/photos/main-building.jpg"
            alt="The college building, brick and blue glass, beside coconut palms"
            width={1600}
            height={1066}
            sizes="(max-width: 900px) 130vw, 75vw"
          />
          <Image
            src="/photos/sewing-lab.jpg"
            alt="A student at an industrial sewing machine"
            width={720}
            height={481}
            sizes="(max-width: 900px) 60vw, 30vw"
          />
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
          <h2 className="display">Rooms made for the work</h2>
          <Link className="more" href="/campus">
            See the whole campus
          </Link>
        </div>
        <div className="rooms-grid">
          <Link href="/campus#shooting-floor">
            <Image
              src="/photos/shooting-floor.jpg"
              alt="The green-screen studio with lights and tripods"
              fill
              sizes="(max-width: 900px) 100vw, 70vw"
            />
            <span>
              <b>Shooting floor</b>
              Full green screen, studio lights, acoustic ceiling
            </span>
          </Link>
          <Link href="/campus#iland">
            <Image src="/photos/imac-lab.jpg" alt="Students coding in the iMac lab" fill sizes="(max-width: 900px) 100vw, 40vw" />
            <span>
              <b>iLand</b>
              The iMac lab for app development
            </span>
          </Link>
          <Link href="/campus#library">
            <Image src="/photos/library-hall.jpg" alt="The library hall with open shelves" fill sizes="(max-width: 900px) 100vw, 40vw" />
            <span>
              <b>Library</b>
              Open shelves and long tables
            </span>
          </Link>
        </div>
      </section>

      <section className="alumni">
        <div className="wrap">
          <Image
            src="/photos/macbook-circle.jpg"
            alt="A student lying on a wooden floor, ringed by dozens of open laptops"
            width={720}
            height={946}
            sizes="(max-width: 900px) 100vw, 40vw"
          />
          <div>
            <h2 className="display">
              Sabinash and Shalini started here. They’re now at the Apple Developer Centre in Bangalore.
            </h2>
            <p>If you’d like to build apps too, start in the iMac lab.</p>
            <Link className="button" href="/campus#iland">
              See the iMac lab
            </Link>
          </div>
        </div>
      </section>

      <section className="cinema top">
        <Image
          src="/photos/radar-stage.jpg"
          alt="Dancers on the RaDar ’25 stage in smoke and spotlights"
          fill
          sizes="100vw"
          quality={88}
        />
        <div className="wrap">
          <h2 className="display">And then there’s RaDar</h2>
          <p>Our cultural night. Dance, live music and a lot of smoke under the open sky.</p>
          <Link className="button glass" href="/life">
            See student life
          </Link>
        </div>
      </section>

      <section className="dark">
        <div className="wrap block">
          <Board />
        </div>
      </section>

      <section className="wrap block duel">
        <figure>
          <Image
            src="/photos/trophy.jpg"
            alt="Students in lilac and black blazers holding up a hackathon trophy"
            width={1600}
            height={1066}
            sizes="(max-width: 900px) 100vw, 56vw"
          />
        </figure>
        <div>
          <h2 className="display">Build two cars. Race one. Send the other to fight.</h2>
          <p>
            That was the brief for the 2026 hackathon. Eight houses, a 200 metre track and 30 minutes. Your laps only
            counted if your combat car was still moving at the end.
          </p>
          <Link className="more" href="/life#hackathon">
            Read the rules
          </Link>
        </div>
      </section>

      <section className="mist" id="fees">
        <div className="wrap block">
          <h2 className="display">Know the cost before you apply</h2>
          <FeeCalculator />
        </div>
      </section>

      <section className="cinema">
        <Image src="/photos/under-the-trees.jpg" alt="Students gathered under the campus trees" fill sizes="100vw" />
        <div className="wrap">
          <h2 className="display">Come and see it for yourself</h2>
          <p>We’re on Karur Main Road at Chinniyampalayam Pirivu, Erode.</p>
          <div className="actions">
            <Link className="button gold" href="/visit">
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
