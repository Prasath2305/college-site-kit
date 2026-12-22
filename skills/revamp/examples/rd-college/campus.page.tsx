import type { Metadata } from "next";
import Image from "next/image";
import { NextStop } from "@/components/NextStop";
import { PageHead } from "@/components/PageHead";
import { rooms } from "@/data/site";

export const metadata: Metadata = {
  title: "Campus",
  description: "The iMac lab, film studio, sewing lab, library, board game arena and a small dinosaur park.",
};

export default function Campus() {
  return (
    <>
      <PageHead
        title="The campus"
        line="Six stops, from the iMac lab to the dinosaurs. Yes, dinosaurs."
        photo="/photos/shooting-floor.jpg"
        focus="50% 60%"
        alt="The green-screen studio"
      />
      <div className="wrap block rooms">
        {rooms.map((r) => (
          <section key={r.id} id={r.id} className="room">
            <Image src={r.photo} alt={r.alt} width={1600} height={1066} sizes="(max-width: 860px) 100vw, 62vw" />
            <div>
              <h2>{r.name}</h2>
              <p>{r.text}</p>
              <Image src={r.second} alt={r.secondAlt} width={900} height={675} sizes="(max-width: 860px) 60vw, 30vw" />
            </div>
          </section>
        ))}
      </div>
      <NextStop href="/life" name="Student life" line="Stage lights, robot cars and ₹10 tea." photo="/photos/radar-group.jpg" />
    </>
  );
}
