"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { college, nav } from "@/data/site";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const open = openOn === path;

  useEffect(() => {
    const check = () => setSolid(window.scrollY > 60);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <header
      className={`site-header ${solid || open ? "solid" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}
    >
      <div className="utility">
        <a href={college.mapLink}>{college.address[0]}</a>
        <span>
          <a href={college.phoneHref}>{college.phone}</a>
          {college.whatsapp && <a href={`https://wa.me/${college.whatsapp}`}>WhatsApp</a>}
          {college.socials.slice(0, 2).map((s) => (
            <a key={s.href} href={s.href}>
              {s.label}
            </a>
          ))}
        </span>
      </div>
      <div className="bar">
        <Link href="/" className="brand" aria-label={`${college.brand[0]}, home`}>
          <Image {...college.logo} alt="" loading="eager" />
          <span>
            {college.brand[0]}
            <small>{college.brand[1]}</small>
          </span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpenOn(open ? null : path)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "open" : ""} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <Link href="/visit" className="button accent" aria-current={path === "/visit" ? "page" : undefined}>
            Apply or visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
