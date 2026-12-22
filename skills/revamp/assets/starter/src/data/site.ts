/*
  Every fact and most of the wording on the site lives here.
  Each value must be backed by a line in docs/facts.md. If the college does not publish something, leave the
  list empty or the value null: the pages hide that part. Never fill a gap with a guess.
*/

export const college = {
  /** true: search engines are told to stay away and the footer says this is a concept. Set to false only once the college has agreed. */
  concept: true,
  url: "https://TODO-concept.vercel.app",
  name: "TODO full legal name of the college",
  /** Two lines beside the logo, for example "RD National College" and "of Arts and Science, Erode". */
  brand: ["TODO short name", "TODO second line"],
  place: "TODO town",
  description: "TODO one factual sentence for search results and link previews, about 140 characters.",
  logo: { src: "/logo.png", width: 400, height: 400 },
  phone: "TODO +91 00000 00000",
  phoneHref: "tel:TODO",
  /** Country code and number, digits only: 91 then ten digits. null if the college has no WhatsApp number. */
  whatsapp: null as string | null,
  email: null as string | null,
  socials: [] as { label: string; href: string }[],
  address: ["TODO street", "TODO town and PIN, state"],
  mapEmbed: "https://www.google.com/maps?q=TODO&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=TODO",
};

/** Photos that do not belong to the college. Shown in the footer. */
export const credits: { what: string; by: string; href: string; licence: string; licenceHref: string }[] = [];

export const nav = [
  { href: "/courses", label: "Courses" },
  { href: "/campus", label: "Campus" },
  { href: "/life", label: "Student life" },
  { href: "/about", label: "People" },
];

/* ---------- Home page hero ---------- */

/**
 * Two to four scenes. `focus` is the object-position on wide screens and `tall` on phones.
 * Set `tall` by looking at a phone screenshot: a wide photo loses about two thirds of its width there.
 */
export const scenes: { name: string; photo: string; focus: string; tall: string; alt: string }[] = [
  { name: "TODO", photo: "/photos/TODO.jpg", focus: "50% 50%", tall: "50% 50%", alt: "TODO" },
];

/* ---------- Courses ---------- */

export type Level = "UG" | "PG" | "PhD" | "Diploma";

export const levelNames: Record<Level, string> = {
  UG: "Undergraduate",
  PG: "Postgraduate",
  PhD: "Doctoral",
  Diploma: "Diploma",
};

export type Course = { degree: string; subject: string; level: Level; field: string };

/** Four to seven groups a school leaver would recognise, not the college's internal department list. */
export const fields: { name: string; photo: string; alt: string }[] = [
  { name: "TODO field", photo: "/photos/TODO.jpg", alt: "TODO" },
];

export const courses: Course[] = [{ degree: "TODO", subject: "TODO", level: "UG", field: "TODO field" }];

/* ---------- Fees ---------- */

export type Fees = {
  /** Follows the total: "a semester" or "a year". */
  period: string;
  tuition: { label: string; amount: number }[];
  /** `monthly` items get a slider for the number of months. Always include { label: "On my own", amount: 0 }. */
  travel: { label: string; amount: number; monthly?: boolean }[];
};

/** null unless the college publishes its fees. The calculator then disappears everywhere. */
export const fees: Fees | null = null;

/* ---------- Campus ---------- */

export type Room = { id: string; name: string; text: string; photo: string; alt: string; second?: string; secondAlt?: string };

export const rooms: Room[] = [{ id: "todo", name: "TODO", text: "TODO", photo: "/photos/TODO.jpg", alt: "TODO" }];

/* ---------- Student life ---------- */

export const gallery: { photo: string; alt: string }[] = [{ photo: "/photos/TODO.jpg", alt: "TODO" }];

/* ---------- People ---------- */

export const founder: { name: string; role: string; quote: string; photo: string } | null = null;
export const vision: string | null = null;
export const mission: string | null = null;
export const people: { name: string; role: string; photo: string; line?: string }[] = [];
