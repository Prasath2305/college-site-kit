import type { Metadata } from "next";
import Image from "next/image";
import { NextPage } from "@/components/NextPage";
import { PageHead } from "@/components/PageHead";
import { rooms } from "@/data/site";

export const metadata: Metadata = {
  title: "Campus",
  description: "TODO name the actual rooms.",
};

export default function Campus() {
  return (
    <>
      <PageHead title="The campus" line="TODO" photo="/photos/TODO.jpg" focus="50% 50%" alt="TODO" />
      <div className="wrap block rooms">
        {rooms.map((r) => (
          <section key={r.id} id={r.id} className="room">
            <Image src={r.photo} alt={r.alt} width={1600} height={1066} sizes="(max-width: 900px) 100vw, 62vw" />
            <div>
              <h2>{r.name}</h2>
              <p>{r.text}</p>
              {r.second && (
                <Image src={r.second} alt={r.secondAlt ?? ""} width={900} height={675} sizes="(max-width: 900px) 72vw, 30vw" />
              )}
            </div>
          </section>
        ))}
      </div>
      <NextPage href="/life" name="Student life" line="TODO" photo="/photos/TODO.jpg" />
    </>
  );
}
