import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/PageHead";
import { college } from "@/data/site";

export const metadata: Metadata = {
  title: "Apply or visit",
  description: "TODO where the campus is and how to ask about admission.",
};

export default function Visit() {
  return (
    <>
      <PageHead title="Apply or visit" line="TODO" photo="/photos/TODO.jpg" focus="50% 50%" alt="TODO" />
      <div className="wrap block visit">
        <section id="enquire">
          <h2>Ask about admission</h2>
          <Suspense>
            <EnquiryForm />
          </Suspense>
        </section>
        <section>
          <h2>Find us</h2>
          <address>
            {college.name}
            {college.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p>
            <a href={college.mapLink}>Open in Google Maps</a>
          </p>
          <p>
            <a href={college.phoneHref}>{college.phone}</a>
          </p>
          <iframe title="Map showing the college" src={college.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </div>
    </>
  );
}
