import type { Metadata } from "next";
import Image from "next/image";
import { NextPage } from "@/components/NextPage";
import { PageHead } from "@/components/PageHead";
import { founder, mission, people, vision } from "@/data/site";

export const metadata: Metadata = {
  title: "People",
  description: "TODO who founded and runs the college.",
};

export default function About() {
  return (
    <>
      <PageHead title="TODO" line="TODO" photo="/photos/TODO.jpg" focus="50% 50%" alt="TODO" />

      {founder && (
        <section className="founder">
          <div className="wrap">
            <Image src={founder.photo} alt={founder.name} width={666} height={712} sizes="(max-width: 900px) 100vw, 40vw" />
            <div>
              <blockquote className="display">“{founder.quote}”</blockquote>
              <p>
                <b>{founder.name}</b>, {founder.role}
              </p>
            </div>
          </div>
        </section>
      )}

      {(vision || mission) && (
        <section className="wrap block aims">
          {vision && (
            <div>
              <h2>Our vision</h2>
              <p>{vision}</p>
            </div>
          )}
          {mission && (
            <div>
              <h2>Our mission</h2>
              <p>{mission}</p>
            </div>
          )}
        </section>
      )}

      {people.length > 0 && (
        <section className="wrap block">
          <h2 className="display">TODO</h2>
          <ul className="people">
            {people.map((p) => (
              <li key={p.name}>
                <Image src={p.photo} alt={p.name} width={600} height={740} sizes="(max-width: 900px) 45vw, 20vw" />
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                {p.line && <p>{p.line}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
      <NextPage href="/visit" name="Visit" line="TODO" photo="/photos/TODO.jpg" />
    </>
  );
}
