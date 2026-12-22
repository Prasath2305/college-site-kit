import type { Metadata } from "next";
import Image from "next/image";
import { NextStop } from "@/components/NextStop";
import { PageHead } from "@/components/PageHead";
import { college, menu } from "@/data/site";

export const metadata: Metadata = {
  title: "Student life",
  description: "RaDar cultural night, Onam, the robot car hackathon, the cafeteria menu and the turf.",
};

const stage = [
  ["radar-veils", "Dancers with lit veils in deep blue light"],
  ["radar-wings", "Three dancers with glowing wings on a blue stage"],
  ["radar-group", "A group in blue and pink dancing on the RaDar ’25 stage"],
  ["radar-keys", "A keyboard player in green stage light"],
];

const day = [
  ["onam-sarees", "Three students in Onam sarees laughing together"],
  ["onam-mundus", "Seven friends in black shirts and white mundus"],
  ["student-crew", "A student crew holding up their laptops and gear"],
  ["amphitheatre", "Students packed onto the amphitheatre steps"],
  ["under-the-trees", "A gathering under the campus trees"],
  ["photo-frame", "Two students posing in a hand-made photo frame"],
];

export default function Life() {
  return (
    <>
      <PageHead
        title="Student life"
        line="Stage lights, robot cars, Onam mornings and ₹10 tea."
        photo="/photos/radar-silhouette.jpg"
        focus="50% 75%"
        alt="Dancers in silhouette against red stage lights"
      />

      <section className="wrap block">
        <h2 className="display">RaDar ’25, from the front row</h2>
        <div className="stage">
          {stage.map(([src, alt]) => (
            <div key={src}>
              <Image src={`/photos/${src}.jpg`} alt={alt} fill sizes="(max-width: 860px) 100vw, 60vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap block flush">
        <h2 className="display">And in daylight</h2>
        <div className="day">
          {day.map(([src, alt]) => (
            <div key={src}>
              <Image src={`/photos/${src}.jpg`} alt={alt} fill sizes="(max-width: 860px) 50vw, 33vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="dark hack" id="hackathon">
        <div className="wrap block">
          <h2 className="display">How to win the car hackathon</h2>
          <ol>
            <li>
              <b>Build two cars.</b> One racer, one fighter. Eight houses enter, and each explains its designs first.
            </li>
            <li>
              <b>Race for 30 minutes.</b> The racer does as many laps of the 200 metre track as it can.
            </li>
            <li>
              <b>Fight at the same time.</b> Five metres away, the combat cars try to put each other out of action.
            </li>
            <li>
              <b>Survive.</b> Only houses with a working combat car can place. Then the lap count decides first, second
              and third.
            </li>
          </ol>
          <p>Rules from the hackathon planned for 27 March 2026.</p>
        </div>
      </section>

      <section className="wrap block food" id="cafeteria">
        <div>
          <h2 className="display">The cafeteria, priced for students</h2>
          <p>Open 9 am to 3.30 pm, Monday to Saturday. When you want something from the grill, try Let’s Meat & Eat.</p>
          <Image
            src="/photos/dosa.jpg"
            alt="A folded masala dosa with chutney and sambar"
            width={1280}
            height={1419}
            sizes="(max-width: 860px) 100vw, 36vw"
          />
        </div>
        <div className="menu">
          {menu.map((m) => (
            <div key={m.time}>
              <h3>{m.time}</h3>
              <ul>
                {m.items.map(([item, price]) => (
                  <li key={item}>
                    {item} <b>₹{price}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cinema" id="turf">
        <Image src="/photos/turf.jpg" alt="A floodlit artificial football pitch at night" fill sizes="100vw" />
        <div className="wrap">
          <h2 className="display">Book the turf</h2>
          <p>Cricket, football and box cricket, with floodlights. 6 am to 11 pm on weekdays, 5.30 am to 11.30 pm at weekends.</p>
          <a
            className="button gold"
            href={`https://wa.me/${college.whatsapp}?text=${encodeURIComponent("Hello, I’d like to book the turf.")}`}
          >
            Book on WhatsApp
          </a>
        </div>
      </section>
      <NextStop href="/about" name="People" line="Meet the people who run the college." photo="/photos/amphitheatre.jpg" />
    </>
  );
}
