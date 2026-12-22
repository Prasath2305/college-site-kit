"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { college, courses } from "@/data/site";

/** Opens WhatsApp, or email when the college has no WhatsApp number, with the message written. Stores nothing. */
export function EnquiryForm() {
  const wanted = useSearchParams().get("course") ?? "";
  const names = courses.map((c) => `${c.degree} ${c.subject}`);
  const [sent, setSent] = useState(false);
  const app = college.whatsapp ? "WhatsApp" : "email";

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = encodeURIComponent(
      [
        `Hello, I’m ${data.get("name")}.`,
        data.get("course") ? `I’d like to know about ${data.get("course")}.` : "I’d like to know about admission.",
        String(data.get("question") ?? "").trim(),
      ]
        .filter(Boolean)
        .join("\n"),
    );
    if (college.whatsapp) window.open(`https://wa.me/${college.whatsapp}?text=${text}`, "_blank", "noopener");
    else window.location.href = `mailto:${college.email}?subject=${encodeURIComponent("Admission enquiry")}&body=${text}`;
    setSent(true);
  }

  // Nowhere to send it: ask people to call instead of showing a form that goes nowhere.
  if (!college.whatsapp && !college.email) {
    return (
      <a className="button" href={college.phoneHref}>
        Call {college.phone}
      </a>
    );
  }

  return (
    <form className="enquiry" onSubmit={submit}>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Course
        <select name="course" key={wanted} defaultValue={names.includes(wanted) ? wanted : ""}>
          <option value="">Not sure yet</option>
          {names.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label>
        Your question
        <textarea name="question" rows={4} />
      </label>
      <button className="button" type="submit">
        {college.whatsapp ? "Write to us on WhatsApp" : "Write to us by email"}
      </button>
      <p aria-live="polite">
        {sent
          ? `Your ${app} app should now be open with the message ready. Press send there to reach us.`
          : `This opens ${app} with your message filled in. Nothing is stored on this site.`}
      </p>
    </form>
  );
}
