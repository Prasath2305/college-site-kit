import Image from "next/image";
import Link from "next/link";

/** The way out of every inner page, so no page is a dead end. */
export function NextPage({ href, name, line, photo }: { href: string; name: string; line: string; photo: string }) {
  return (
    <Link href={href} className="next-page">
      <span className="next-photo">
        <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
      </span>
      <span className="next-text">
        <b>{name}</b>
        <span>{line}</span>
      </span>
    </Link>
  );
}
