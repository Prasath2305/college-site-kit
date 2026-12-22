import Link from "next/link";
import { college, credits, nav } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{college.name}</p>
          <address>
            {college.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/visit">Apply or visit</Link>
          </li>
        </ul>
        <ul>
          <li>
            <a href={college.phoneHref}>{college.phone}</a>
          </li>
          {college.email && (
            <li>
              <a href={`mailto:${college.email}`}>{college.email}</a>
            </li>
          )}
          {college.whatsapp && (
            <li>
              <a href={`https://wa.me/${college.whatsapp}`}>WhatsApp</a>
            </li>
          )}
          {college.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap fine">
        {college.concept && `Design concept prepared for ${college.name}. This is not the college’s official website. `}
        {credits.map((c) => (
          <span key={c.href}>
            {c.what} by <a href={c.href}>{c.by}</a>, <a href={c.licenceHref}>{c.licence}</a>.{" "}
          </span>
        ))}
        {credits.length ? "All other photos belong to the college." : "Photos belong to the college."}
      </p>
    </footer>
  );
}
